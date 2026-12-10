import { getResourceLoadPath } from "../paths.js";
import Layout from "./layout.js";
import Link from "./link.js";
import Title from "./title.js";

interface AboutPageProps {
    route: string,
};
export default function AboutPage(props: AboutPageProps): React.ReactNode {
    const heroImage = {
        inputPath: getResourceLoadPath("about_hero.jpg"),
        // Setting this too low makes the image jump when switching between landscape and portrait.
        objectFitHorizontal: 65,
        objectFitVertical: 40,
        children: <Title isHero={true} title="About & Contact" />,
    };
    return <Layout
        route={props.route}
        title="About & Contact Chris"
        styleSheets={["always.css", "article.css"]}
        heroImage={heroImage}
    >
        <div className="markdown_body about_page">
            <p className="about_page_right"><em>Thirty seconds and counting.</em></p>
            <p className="about_page_right"><em>Astronauts reported, feels good.</em></p>
            <hr />

            <p className="about_page_left">
                Welcome to my place on the web!<br />
                I'm Christopher Besch, Chris.
                Besides expressing myself on this website I engineer avionics at the German Aerospace Centre (DLR) Institute of Space Systems.
                Before, I worked in DevOps at IBM.
                Besides my job I'm pursuing a Masters degree in Informatics at the Karlsruhe Institute of Technology and am associated with research at the Chair for Embedded Systems.
            </p>

            <hr />
            <p className="about_page_right"><em>T minus 25 seconds.</em></p>
            <p className="about_page_right"><em>Twenty seconds and counting.</em></p>
            <hr />

            <p className="about_page_left">
                Give me a chance at generally relaying what I enjoy working on:
            </p>
            <ol className="about_page_left">
                <li>
                    I enjoy reasoning about real-world topics; condensing something complex into a very small comprehensible <i>thing</i> and drawing conclusions, explanations.
                    I cherish these small, understandable, <i>understood</i>, logical things.
                    I cherish short, concise, simple software source code that you can quickly reason about.
                </li>
                <li>
                    I enjoy packaging these <i>things</i> and transfering them to other people.
                    Articles, talks, discussions are all versions of that.
                    Software code meant to be read by other people, as good code should be, belongs on this list, too.
                    I deeply believe in open exchange to build higher.
                    I believe in <Link href="/articles/open_source/">Open-Source</Link>.
                </li>
                <li>
                    I enjoy discussing what we actually <i>want</i>; e.g., is what the customer asked for really what she wants?
                    There's something to receiving a complex request, discussing what is really needed and then solving it with existing technology and maybe a novel configuration.
                </li>
                <li>
                    I have a knack for focusing on the worst case; e.g, what is the worst case execution time and do we trust the suppliers?
                    <li>
                        Something I'm often struggling with is a lack of motivation for things I already know the solution to.
                        It's only once I've started and gotten stuck that work motivates me to an intoxicating level.
                    </li>
                    <li>
                        I prefer working in a team, especially interdisciplinary.
                    </li>
                    <li>
                        For the life of me, I hate not getting the time to do things properly.
                        High stakes give me the excuse to sink so much time into the details.
                        And I am obsessed with the details that matter; <b>I'm obsessed with quality</b>.
                    </li>
                </li>
            </ol>
            <p className="about_page_left">
                That's why I like autonomous, real-time, embedded systems in critical applications so much.
                As people, we think very hard about what exactly it is we want.
                And then we realize axactly what we want using computers.
                To me, an embedded system is our understanding of a problem, condensed into a tiny, physical thing.
                It doesn't just make the problem go away but enables us to build on top of it.
            </p>

            <hr />
            <p className="about_page_right"><em>T minus 15 seconds, guidance is internal.</em></p>
            <p className="about_page_right"><em>12, 11, 10, 9, ignition sequence start...</em></p>
            <hr />

            <p className="about_page_left">
                What's more about me?
                There's something about writing that really fixates me!
                I always jump at every opportunity to <i>write</i>.
                My homepage is quite the outlet in the form of <Link href="/articles/">articles</Link>.<br />
                And then, of course, there's photography!
                I happen to work an office job.
                Sometimes I'm in a clean-room but I still stare at the same screen, day in, day out.
                Therefore, the kind of photography I do gets me elsewhere, forces me outside and lets me keep something from every hike.
                Of course, I <Link href="/tag/photography/">write on photography</Link> and have a <Link href="/photography/">portfolio</Link> for you to explore.<br />
                Another hobby of mine is amateur radio, my love for which I've <Link href="/articles/ham_radio/">described elsewhere</Link> already.<br />
                Lastly, I do appreciate good computer games.
                I <Link href="/tag/gaming/">write about those</Link>, too.<br />
                And of course, there's a lot of love for my Significant Other, too.
            </p>

            <hr />
            <p className="about_page_right"><em>...6, 5, 4, 3...</em></p>
            <p className="about_page_right"><em>...2, 1, zero, all engine running...</em></p>
            <hr />

            <p className="about_page_left">
                If you'd like to reach out, say <i>hi</i> via:
            </p>
            <ul className="about_page_left">
                <li>
                    <Link href="mailto:mail@chris-besch.com">mail@chris-besch.com</Link><br />
                    (PGP: <Link href={"/pgp_pub_key.asc"}><em>9393 2AD1 1DCC 2CCB 4852 AE70 D610 18FF A38E 5AFA</em></Link>),
                </li>
                <li>
                    <Link href="/articles/ham_radio/">DC8RIS</Link>,
                </li>
                <li>
                    <Link href="https://orcid.org/0009-0009-5251-4269">
                        <img
                            src="/orcid_16x16.png"
                            style={{ width: "1em", marginInlineStart: "0.5em" }}
                            alt="ORCID iD icon" />
                        orcid.org/0009-0009-5251-4269
                    </Link> or
                </li>
                <li>
                    <Link href="https://codeberg.org/christopher-besch">codeberg.org/christopher-besch</Link>,
                </li>
                <li>
                    <Link href="https://github.com/christopher-besch">github.com/christopher-besch</Link>,
                </li>
                <li>
                    <Link href="https://www.linkedin.com/in/christopher-besch">linkedin.com/in/christopher-besch</Link>.
                </li>
            </ul>

            <hr />
            <p className="about_page_right"><em>LIFT-OFF! We have a lift-off, 32 minutes past the hour.</em></p>
            <p className="about_page_right"><em>Lift-off on Apollo 11.</em></p>
        </div>
    </Layout >;
}
