import Layout from "./layout.js";
import Image from "./image.js";
import { getDefaultExportedImage } from "./image.js";
import type { ImageProps } from "./image.js";
import Title from "./title.js";
import Button from "./button.js";
import PhotosList from "./photos_list.js";
import { getNearestListedNeighbours } from "../embedding.js";
import { loadPhotographyPath } from "../paths.js";
import type { Asset } from "../assets.js";
import ReactTo from "./react_to.js";

const nearestNeighbours = 6;
const antiNeighbours = 0;

interface PhotoPageProps {
    route: string,
    idx: number,
    assets: Asset[],
}
export default async function PhotoPage(props: PhotoPageProps): Promise<React.ReactNode> {
    const similarAssets = getNearestListedNeighbours(props.idx, nearestNeighbours, antiNeighbours, props.assets);
    const banner = props.assets[props.idx]!.cachePath;

    const imageProps: ImageProps = {
        inputPath: props.assets[props.idx]!.cachePath,
        lazy: false,
    };
    const exportedImage = await getDefaultExportedImage(imageProps);
    const originalWidth = exportedImage.originalWidth;
    const originalHeight = exportedImage.originalHeight;
    const originalArea = originalWidth * originalHeight;
    const maxShownWidth = exportedImage.sizes[exportedImage.sizes.length - 1]!.width;
    const maxShownHeight = exportedImage.sizes[exportedImage.sizes.length - 1]!.height;
    const maxShownArea = maxShownWidth * maxShownHeight;
    const AreaFactor = originalArea / maxShownArea;

    return (
        <Layout
            route={props.route}
            banner={banner}
            title="Chris' Photo"
            styleSheets={["always.css", "default.css"]}
        >
            <div className="photo_page">
                <Image {...imageProps} />
            </div>
            <p className="photo_page_text">
                shown in {Math.round(AreaFactor)}x reduced resolution; original: {originalWidth} x {originalHeight}
            </p>
            <ReactTo route={props.route} tags={props.assets[props.idx]!.tags.filter(t => t != "photography")} />
            <Title isHero={false} title="Similar Photos" />
            <PhotosList assets={similarAssets} />
            <Button href={loadPhotographyPath} text="All Photos" />
        </Layout>
    );
}
