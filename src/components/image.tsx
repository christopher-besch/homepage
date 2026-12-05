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

import type React from "react";
import { convertImageOnPool } from "../worker/worker_pool.js";
import type { ImageSize } from "../convert_image.js";
import type { ExportedImage } from "../convert_image.js";

// 1600 is the max width and height of any image on my homepage.
// 1200 is important because that's the max width I use in the social preview.
const defaultWidths = [400, 800, 1200, 1600];
// Making this too much portrait is a problem with say 60% images (i.e., the ones we use in the articles).
const portraitAspectRatio = 3 / 4;
const portraitWidths = [400, 800];
// On portrait devices with relatively wide screens (i.e. a square device) there is a jump when we switch to the portrait image.
// This is because an almost square device that is small enough will render the portrait image but should actually show some more of the edges of the image (i.e., the landscape image would be better).
// This can't easily be solved because such devices have a small width and appear as a portrait device.
// Therefore the media query in the picture sources can't differentiate between these two types of devices.
// We keep this because it really isn't much of a problem.
// Firstly, these kinds of devices don't really exist anyways.
// Secondly, the jump is not a big issue.
const portraitMaxWidth = 500;

export interface ImageProps {
    inputPath: string,
    lazy: boolean,
    // Should the background be left transparent (true) or an lqip (false)?
    transparent?: boolean,
    alt?: string,
    // When we use object-fit: cover and we use a landscape photo on a portrait device, we might want to create a separate image for this purpose.
    // The other direction (using a portrait image on a landscape device) would be possible, too, but isn't implemented.
    portraitVersion?: {
        objectFitPositionH: number,
    },
}

function sizesToSrcSet(sizes: ImageSize[]): string {
    return sizes.map((size, _) => `${size.loadPath} ${size.width}w`).join(",");
}

// We may only use this function to the get the actual load path of any image.
// That's because converting the same image with different configs is not allowed.
// Calling this multiple times is fine because convertImageOnPool caches.
export async function getDefaultExportedImage(props: ImageProps): Promise<ExportedImage> {
    return await convertImageOnPool({
        inputPath: props.inputPath,
        widths: defaultWidths,
        lqipWidth: 3,
        lqipHeight: 3,
        portraitVersion: props.portraitVersion != undefined ? {
            objectFitPositionH: props.portraitVersion.objectFitPositionH,
            aspectRatio: portraitAspectRatio,
            widths: portraitWidths,
        } : undefined,
    });
}

export default async function Image(props: ImageProps): Promise<React.ReactNode> {
    const exportedImage = await getDefaultExportedImage(props);

    const defaultWidth = exportedImage.sizes[0]!.width;
    const defaultHeight = exportedImage.sizes[0]!.height;
    const lqip = props.transparent != undefined && props.transparent ? undefined : exportedImage.lqip;
    const defaultSrcSet = sizesToSrcSet(exportedImage.sizes);

    if ((exportedImage.portraitSizes == undefined) != (props.portraitVersion == undefined)) {
        throw new Error("portrait undefined mismatch");
    }
    const alt = props.alt != undefined ? props.alt : "";
    const loading = props.lazy ? "lazy" : "eager";
    const fetchPriority = props.lazy ? "auto" : "high";
    const imgTag = <img srcSet={defaultSrcSet} width={defaultWidth} height={defaultHeight} alt={alt} style={lqip} loading={loading} fetchPriority={fetchPriority} />;

    if (exportedImage.portraitSizes != undefined) {
        const portraitSrcSet = sizesToSrcSet(exportedImage.portraitSizes)
        const portraitWidth = exportedImage.portraitSizes[0]!.width;
        const portraitHeight = exportedImage.portraitSizes[0]!.height;
        // We use the original landscape image for landscape devices and for thinner portrait ones we use the portrait image.
        // This cuts down on the needed bandwidth because we only load a smaller image while keeping image resolution high.
        return <picture className="image_picture" >
            <source srcSet={defaultSrcSet} type="image/webp" width={defaultWidth} height={defaultHeight} media={`(orientation: landscape)`} />
            {/* We don't switch to the portrait image immediately and wait for smaller device widths. */}
            {/* This is because the image is thinner than a perfect square. */}
            <source srcSet={portraitSrcSet} type="image/webp" width={portraitWidth} height={portraitHeight} media={`(orientation: portrait) and (max-width: ${portraitMaxWidth}px)`} />
            {imgTag}
        </picture>;
    } else {
        // We don't need any source tags when there's no art direction.
        return <picture className="image_picture" >{imgTag}</picture>;
    }
}
