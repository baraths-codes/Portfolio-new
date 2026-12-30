"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
export function Header() {
  return <header className="site-header"><Link className="brand" href="/" aria-label="Barath home">b<span>.</span></Link><nav aria-label="Main navigation"><a href="/#about">About</a><a href="/#skills">Skills</a><a href="/#work">Projects</a><a href="/#experience">Experience</a></nav><a className="nav-cta" href="/#contact">Let’s talk <span>↗</span></a></header>;
}
export function Footer() {
  return <footer className="footer"><span>© {new Date().getFullYear()} Barath M.</span><div><a href="https://github.com/baraths-codes" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/barath-codes/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="#top">Back to top ↑</a></div></footer>;
}
export function ProjectPreview({ kind, title, screenshot, screenshotAlt }: { kind: string; title: string; screenshot?: string; screenshotAlt?: string }) {
  return <div className={"project-preview " + kind + (screenshot ? " has-screenshot" : "")} role={screenshot ? undefined : "img"} aria-label={screenshot ? undefined : title + " project screenshot will be added"}>
    {screenshot ? <Image src={screenshot} alt={screenshotAlt || title} fill sizes="(max-width: 560px) 88vw, (max-width: 800px) 80vw, 44vw" className="project-screenshot" /> :
      <div className="preview-placeholder"><span>PROJECT PREVIEW</span><strong>{title}</strong><small>Actual screenshot to be supplied</small></div>}
  </div>;
}
export function ScreenshotLightbox({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <><button className="screenshot-trigger" type="button" onClick={() => setOpen(true)} aria-label={"Enlarge screenshot for " + title}>{children}<span className="zoom-hint">Click to enlarge ↗</span></button>{open && <div className="lightbox" role="dialog" aria-modal="true" aria-label={title + " preview"} onClick={() => setOpen(false)}><button className="lightbox-close" type="button" onClick={() => setOpen(false)} aria-label="Close preview">×</button><div className="lightbox-content" onClick={e => e.stopPropagation()}>{children}<p>{title} · Project preview</p></div></div>}</>;
}
