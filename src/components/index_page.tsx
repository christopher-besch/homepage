import type { Article } from "../articles.js";
import type { Asset } from "../assets.js";
import { getResourceLoadPath, getArticleRoute, getTagRoute, loadArticlesPath, loadPhotographyPath, loadProjectsPath, loadTalksPath, loadAboutPath } from "../paths.js";
import type { Project } from "../projects.js";
import type { Talk } from "../talks.js";
import Button from "./button.js";
import CardsList from "./cards_list.js";
import Layout from "./layout.js";
import Link from "./link.js";
import PhotosList from "./photos_list.js";
import Title from "./title.js";

interface IndexPageProps {
    route: string,
    portfolio: Asset[],
    articles: Article[],
    talks: Talk[],
    projects: Project[],
}
export default function IndexPage(props: IndexPageProps): React.ReactNode {
    const projectsToShow = props.projects
        .filter(a => a.listed)
        .slice(0, 2);
    const talksToShow = props.talks
        .filter(a => a.listed)
        .slice(0, 2);
    const articlesToShow = props.articles
        .filter(a => a.listed)
        .slice(0, 4);
    const portfolioToShow = props.portfolio
        .slice(0, 5);

    return (
        <Layout
            route={props.route}
            title="Chris' Homepage"
            styleSheets={["always.css", "default.css", "article.css"]}
            heroImage={{
                inputPath: getResourceLoadPath("index_hero.jpg"),
                objectFitHorizontal: 65,
                objectFitVertical: 30,
                children: <div className="index_page_title">
                    <h1>Welcome&nbsp;to Chris'&nbsp;Place!</h1>
                    <h2>What are you here for?</h2>
                    <div className="index_page_links index_page_types">
                        {/* The icons are google material icons, Apache 2.0 license: https://github.com/google/material-design-icons/blob/master/LICENSE */}
                        <Link href={loadPhotographyPath}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M360-400h400L622-580l-92 120-62-80-108 140Zm-40 160q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-560h80v560h560v80H160Zm160-720v480-480Z" /></svg>
                            <span>Photos</span>
                        </Link>
                        <Link href={getArticleRoute("ham_radio")}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M440-80v-331q-18-11-29-28.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 23-11 41t-29 28v331h-80ZM204-190q-57-55-90.5-129.5T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 86-33.5 161T756-190l-56-56q46-44 73-104.5T800-480q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 69 27 129t74 104l-57 57Zm113-113q-35-33-56-78.5T240-480q0-100 70-170t170-70q100 0 170 70t70 170q0 53-21 99t-56 78l-57-57q25-23 39.5-54t14.5-66q0-66-47-113t-113-47q-66 0-113 47t-47 113q0 36 14.5 66.5T374-360l-57 57Z" /></svg>
                            <span>HAM Radio</span>
                        </Link>
                        <Link href={loadProjectsPath}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M320-240 80-480l240-240 57 57-184 184 183 183-56 56Zm320 0-57-57 184-184-183-183 56-56 240 240-240 240Z" /></svg>
                            <span>Software</span>
                        </Link>
                        <Link href={loadTalksPath}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M840-120v-640H120v320H40v-320q0-33 23.5-56.5T120-840h720q33 0 56.5 23.5T920-760v560q0 33-23.5 56.5T840-120ZM360-400q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0-80q33 0 56.5-23.5T440-560q0-33-23.5-56.5T360-640q-33 0-56.5 23.5T280-560q0 33 23.5 56.5T360-480ZM40-80v-112q0-34 17.5-62.5T104-298q62-31 126-46.5T360-360q66 0 130 15.5T616-298q29 15 46.5 43.5T680-192v112H40Zm80-80h480v-32q0-11-5.5-20T580-226q-54-27-109-40.5T360-280q-56 0-111 13.5T140-226q-9 5-14.5 14t-5.5 20v32Zm240-400Zm0 400Z" /></svg>
                            <span>Talks</span>
                        </Link>
                        {/*
                        // Done for some space in-between
                        </div>
                        <div className="index_page_links index_page_articles_title">
                        */}
                        <Link href={loadArticlesPath}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M280-280h280v-80H280v80Zm0-160h400v-80H280v80Zm0-160h400v-80H280v80Zm-80 480q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z" /></svg>
                            <span>Articles</span>
                        </Link>
                        <Link href={loadAboutPath}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M12,18ZM4,20V17.2q0-0.85 0.44-1.56q0.44-0.71 1.16-1.09q1.55-0.78 3.15-1.16T12,13q0.1,0 0.18,0t0.18,0q-0.28,0.45-0.41,0.96Q11.8,14.48 11.8,15q-1.35,0.03-2.69,0.36T6.5,16.35Q6.28,16.48 6.14,16.7Q6,16.93 6,17.2V18h7.08l2,2H4Zm5.18-9.18Q8,9.65 8,8T9.18,5.18T12,4t2.83,1.18T16,8t-1.17,2.82T12,12T9.18,10.83Zm4.24-1.41Q14,8.82 14,8T13.41,6.59T12,6T10.59,6.59Q10,7.18 10,8t0.59,1.41T12,10t1.41-0.59ZM12,8Zm5.9,12l-3.5-3.5q-0.32-0.32-0.46-0.7q-0.14-0.38-0.14-0.75q0-0.8 0.57-1.42T15.85,13q0.7,0 1.1,0.32T17.9,14.2q0.5-0.5 0.91-0.85Q19.23,13 19.95,13q0.92,0 1.49,0.64T22,15.08q0,0.38-0.15,0.75T21.4,16.5L17.9,20Z" /></svg>
                            <span>About</span>
                        </Link>
                    </div>
                    <div className="index_page_links index_page_tags">
                        <Link href={getTagRoute("linux")}><span>#linux</span></Link>
                        <Link href={getTagRoute("docker")}><span>#docker</span></Link>
                        <Link href={getTagRoute("hardware")}><span>#hardware</span></Link>
                        <Link href={getTagRoute("web")}><span>#web</span></Link>
                        <Link href={getTagRoute("photography")}><span>#photography</span></Link>
                        {/* <Link href={getTagRoute("politics")}><span>#politics</span></Link> */}
                        <Link href={getTagRoute("cooking")}><span>#cooking</span></Link>
                    </div>
                </div>,
            }}>

            <Title isHero={false} title="Reviewed Publications" />
            <div className="index_page_publications markdown_body">
                <ol>
                    <li>
                        <em>Christopher Besch, Janis S. Häseker, Hassan Nassar, Norbert Tóth, Jörg Henkel</em><br />
                        <b>Automating Firmware Generation from Schematics for Microcontroller based Designs</b><br />
                        In IEEE Embedded Systems Letters (ESWEEK 2026 Special Issue), Oct 2026.<br />
                        <Link href="https://doi.org/10.1109/les.2026.3728037">doi</Link>
                        {" | "}
                        <Link href="/articles/automating_firmware_generation_from_schematics.pdf">preprint pdf</Link>
                        {" | "}
                        <Link href="https://present.chris-besch.com/2026_08_16_kicad_firmware_generation/kicad_firmware_generation_3_min_recording.mp4">video</Link>
                        {" | "}
                        <Link href="https://present.chris-besch.com/2026_10_07_kicad_firmware_generation/">slides</Link>
                        {" | "}
                        <Link href="https://present.chris-besch.com/2026_10_07_kicad_firmware_generation/poster.pdf">poster</Link>
                        {" | "}
                        <Link href="/bibtex.bib">bibtex</Link>
                    </li>
                </ol>
            </div>

            <Title isHero={false} title="Articles" />
            <CardsList cards={articlesToShow} />
            <Button href={loadArticlesPath} text="All Articles" />

            <Title isHero={false} title="Photos" />
            <PhotosList assets={portfolioToShow} />
            <Button href={loadPhotographyPath} text="All Photos" />

            <Title isHero={false} title="Talks" />
            <CardsList cards={talksToShow} />
            <Button href={loadTalksPath} text="All Talks" />

            <Title isHero={false} title="Software Projects" />
            <CardsList cards={projectsToShow} />
            <Button href={loadProjectsPath} text="All Software Projects" />
        </Layout>
    );
}
