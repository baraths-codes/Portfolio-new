import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer, ProjectPreview, ScreenshotLightbox } from "../../components";
import { projects } from "../../data";
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <main id="top"><Header/><section className="detail-shell shell"><Link className="back-link" href="/#work">← Back to selected work</Link><div className="detail-kicker">{project.number} / {project.category}</div><h1>{project.title}</h1><p className="detail-lead">{project.summary}</p><ScreenshotLightbox title={project.title}><ProjectPreview kind={project.preview} title={project.title}/></ScreenshotLightbox><div className="detail-content"><div><span className="detail-label">OVERVIEW & PURPOSE</span><p>{project.overview}</p><p className="stack-line"><strong>Technologies:</strong> {project.stack}.</p></div><aside><span className="detail-label">PROJECT LINKS</span><div className="detail-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub repository ↗</a> : null}{project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live application ↗</a> : null}{!project.github && !project.live ? <p>Public repository or demo link has not been supplied yet.</p> : null}</div></aside></div><div className="detail-next"><span>MORE PROJECTS</span><Link href="/#work">Explore selected work ↗</Link></div></section><section className="contact-section compact-contact"><div className="shell"><div className="section-label"><span>CONTACT</span><span>OPEN TO INTERNSHIPS</span></div><h2>Let’s build<br/><em>something useful.</em></h2><div className="contact-actions"><a className="button button-accent" href="mailto:">Email me ↗</a><a className="button button-outline" href="https://github.com/baraths-codes" target="_blank" rel="noreferrer">GitHub ↗</a></div><Footer/></div></section></main>;
}
