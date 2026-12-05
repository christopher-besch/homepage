// Copyright 2025 Christopher Besch
// This file is published under the MIT license:

// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:

// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.

// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import sharp from "sharp";
import { createImageDeployPath, createImageLoadPath } from "./paths.js";
import * as fs from "fs";
import * as crypto from "crypto";
import type React from "react";

function colorToCss(r: number, g: number, b: number, a: number): string {
    if (a == 255) {
        return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
    } else {
        const af = (a / 255).toFixed(3);
        return `rgba(${r}, ${g}, ${b}, ${af})`;
    }
}

// Create a blurry background for the img tag so that there's something while the picture hasn't arrived yet.
// This function doesn't change the image but creates its own clone.
async function getLqip(image: sharp.Sharp, width: number, height: number): Promise<React.CSSProperties> {
    const clonedImage = image.clone();
    const { data, info } = await clonedImage.resize(width, height, { fit: "fill" }).raw().ensureAlpha().toBuffer({ resolveWithObject: true });
    if (info.channels != 4) {
        throw new Error("channels is not 4");
    }
    if (data.length != width * height * 4) {
        throw new Error("number of pixels doesn't match");
    }

    const pixels: string[] = [];
    for (let i = 0; i < width * height; i++) {
        const base = i * 4;
        const r = data[base + 0]!;
        const g = data[base + 1]!;
        const b = data[base + 2]!;
        const a = data[base + 3]!;
        pixels.push(colorToCss(r, g, b, a));
    }

    const singleImage = await clonedImage.resize(1, 1, { fit: "fill" }).raw().ensureAlpha().toBuffer({ resolveWithObject: true });
    const background = colorToCss(singleImage.data[0]!, singleImage.data[1]!, singleImage.data[2]!, singleImage.data[3]!);

    // Somewhat decrease the elipse size with higher width and height.
    const elipseWidth = Math.round(200 / width);
    const elipseHeight = Math.round(200 / height);
    let gradients: string[] = [];
    for (let y = 0; y < height; ++y) {
        for (let x = 0; x < width; ++x) {
            // One gradient for each pixel.
            const i = y * width + x;
            // Where should the center of the gradient be?
            const percentX = Math.round(100 / (width + 1) * (x + 1));
            const percentY = Math.round(100 / (height + 1) * (y + 1));
            gradients.push(`radial-gradient(${elipseWidth}% ${elipseHeight}% at ${percentX}% ${percentY}%, ${pixels[i]}, transparent)`);
        }
    }
    // TODO: find something better. Using a single value for a linear gradient is not spec.
    gradients.push(`linear-gradient(${background})`);

    return {
        backgroundImage: gradients.join(","),
        backgroundPosition: "0 0, 0 100%",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
    };
}

// All the parameters needed to convert an image.
export interface ConvertImageProps {
    // the input image's path
    inputPath: string,
    // the requested widths of the output images
    widths: number[],
    // the width of the low quality image preview
    lqipWidth: number,
    // the height of the low quality image preview
    lqipHeight: number,
    // When we use object-fit: cover and we use a landscape photo on a portrait device, we might want to create a separate image for this purpose.
    // The other direction (using a portrait image on a landscape device) would be possible, too, but isn't implemented.
    portraitVersion?: {
        // the first value in object-position
        objectFitPositionH: number,
        // the aspect ratio of the cropped image
        aspectRatio: number,
        // the requested widths of the output images
        widths: number[],
    }
};

// Represent one size of the image.
export interface ImageSize {
    // The width in pixels of this size.
    width: number;
    // The height in pixels of this size.
    height: number;
    loadPath: string;
};

// This function doesn't change the image but creates its own clone.
function cropImageHorizontally(image: sharp.Sharp,
    originalWidth: number,
    originalHeight: number,
    aspectRatio: number,
    objectFitPositionH: number
): {
    image: sharp.Sharp,
    // Return the output width and height because image.metadata() always reads the header of the input file.
    width: number,
    height: number
} {
    const targetHeight = originalHeight;
    const targetWidth = Math.round(targetHeight * aspectRatio);
    // This replicates CSS' behaviour with object-fit: cover and object-position.
    const cropLeft = Math.floor(0 * (1 - objectFitPositionH / 100) + (originalWidth - targetWidth) * (objectFitPositionH / 100));
    const cropRight = Math.ceil((originalWidth - targetWidth) * (1 - objectFitPositionH / 100) + 0 * (objectFitPositionH / 100));
    if (cropLeft + targetWidth + cropRight != originalWidth) {
        throw new Error(`Widths don't add up: left: ${cropLeft} target: ${targetWidth} right: ${cropRight} actual: ${originalWidth}`);
    }
    return {
        image: image.clone().extract({ left: cropLeft, width: targetWidth, top: 0, height: targetHeight }),
        width: targetWidth,
        height: targetHeight,
    };
}

// This function doesn't change the image but creates its own clone.
function resizeImage(
    hash: string,
    image: sharp.Sharp,
    width: number,
    height: number,
): ImageSize {
    const deployPath = createImageDeployPath(hash, width, height);
    // If the path already exists, the hashes match and we can use the cache.
    if (!fs.existsSync(deployPath)) {
        console.log(`converting ${deployPath}`);
        // We don't need to await this.
        // This can happen in the background.
        image.clone().resize(width, height).toFile(deployPath).catch(e => { throw e; });
    }
    return {
        width: width,
        height: height,
        loadPath: createImageLoadPath(hash, width, height),
    };
}

// This function doesn't change the image but creates its own clone if needed.
// The largest width declares the maximum width and height any image may have.
function resizeImageMultiple(
    image: sharp.Sharp,
    originalWidth: number,
    originalHeight: number,
    hash: string,
    targetWidths: number[],
): ImageSize[] {
    // We can't upscale the image.
    let downscalableWidths = targetWidths.filter(width => width <= originalWidth);
    const largerWidths = targetWidths.filter(width => width > originalWidth);
    if (largerWidths.length != 0 && !downscalableWidths.includes(originalWidth)) {
        // There is a wished for width that the we can't produce because the input is too small.
        // But the actual input width is throw away because there is no whished for width exactly that wide.
        // This problem can be very severe.
        // Therefore we add the original width, too.
        downscalableWidths.push(originalWidth);
    }

    const maxWidth = Math.max(...targetWidths);
    const resizeSizes: { width: number, height: number }[] = [];
    downscalableWidths.sort((a, b) => a - b);
    for (let width of downscalableWidths) {
        let height = Math.floor(width / originalWidth * originalHeight);
        // When the image is so portrait we'd include an awful amount of pixels.
        // Don't do that.
        // In that case we scale the image down.
        if (height > maxWidth) {
            height = maxWidth;
            // Recalculate to keep aspect ratio.
            width = Math.floor(height / originalHeight * originalWidth);
            // Ensure we're not already creating this size.
            if (!downscalableWidths.includes(width)) {
                resizeSizes.push({ width, height });
            }
            // We're going through this list in ascending order;
            // everything that's to come is only bigger.
            break;
        }
        resizeSizes.push({ width, height });
    };

    let finalSizes: ImageSize[] = [];
    for (let { width, height } of resizeSizes) {
        if (width > maxWidth || height > maxWidth) {
            throw new Error;
        }
        finalSizes.push(resizeImage(hash, image, width, height));
    };
    if (finalSizes.length == 0) {
        throw new Error;
    }
    return finalSizes;
}

export interface ExportedImage {
    originalWidth: number,
    originalHeight: number,
    // a map from width to static resource path of the image with that width
    // Widths shall contain all wished for widths.
    // If the image is smaller than any of them, that width won't be used.
    sizes: ImageSize[];
    // Same as sizes but with the portrait version of the image if requested.
    portraitSizes?: ImageSize[];
    // The low quality image preview.
    // There's only one lqip for the entire image.
    lqip: React.CSSProperties;
};

export async function convertImage(props: ConvertImageProps): Promise<ExportedImage> {
    const file = await fs.promises.readFile(props.inputPath);
    const hash = crypto.hash("md5", file);
    const image = sharp(file).autoOrient().webp({ quality: 80, effort: 6 });
    const metadata = await image.metadata();
    const originalWidth = metadata.autoOrient.width;
    const originalHeight = metadata.autoOrient.height;

    let portraitSizes: ImageSize[] | undefined = undefined;
    if (props.portraitVersion != undefined) {
        const crop = cropImageHorizontally(image, originalWidth, originalHeight, props.portraitVersion.aspectRatio, props.portraitVersion.objectFitPositionH);
        // Add the objectFitPositionH to the hash so that when we change that, the cache doesn't bother us.
        // The aspect ratio is already part of the final file because of it's width and height.
        portraitSizes = resizeImageMultiple(crop.image, crop.width, crop.height, `${hash}_${props.portraitVersion.objectFitPositionH}`, props.portraitVersion.widths)
    }

    return {
        originalWidth,
        originalHeight,
        sizes: resizeImageMultiple(image, originalWidth, originalHeight, hash, props.widths),
        lqip: await getLqip(image, props.lqipWidth, props.lqipHeight),
        portraitSizes: portraitSizes
    };
}
