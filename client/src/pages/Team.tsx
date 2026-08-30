import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { BrandWordmark } from "@/components/BrandWordmark";
import { useReveal } from "@/hooks/useReveal";

export default function Team() {
  const pageRef = useReveal<HTMLDivElement>();

  return (
    <div className="team-page" ref={pageRef}>
      <header className="team-header">
        <a className="team-back" href="/"><ArrowLeft size={16} /> Back to <BrandWordmark /></a>
        <a className="team-contact" href={siteConfig.contact.whatsappHref} target="_blank" rel="noreferrer">Talk on WhatsApp <ArrowUpRight size={15} /></a>
      </header>
      <main>
        <section className="team-hero">
          <div className="team-intro reveal">
            <span className="team-eyebrow">Our team</span>
            <h1>People who make<br /><i>local feel possible.</i></h1>
            <span className="team-rule" />
            <div className="team-copy">
              <p>We’re a small, thoughtful team of designers and developers who believe local businesses deserve a digital presence that feels as considered as the work they do every day.</p>
              <p>Our experience spans strategy, visual design and dependable frontend builds. We bring those disciplines together without the layers, jargon or distance of a large agency.</p>
              <p>From the first conversation to launch day, you work with people who listen closely, explain clearly and care about getting the details right.</p>
            </div>
            <div className="team-signoff"><strong>Small team. Serious care.</strong><span>Built for growing businesses in Noida and beyond.</span></div>
          </div>
          <div className="team-photo-wrap reveal"><img src={siteConfig.images.teamPortrait} alt="A creative team collaborating together in a bright studio" fetchPriority="high" decoding="async" /></div>
        </section>
        <section className="team-values">
          <div className="team-values-intro"><span className="team-eyebrow">How we work</span><h2>Good work starts<br /><i>with a good listen.</i></h2></div>
          <div className="team-values-list"><div><span>01</span><p><strong>Curious first.</strong> We start by understanding your business, your customers and the place you hold in the neighbourhood.</p></div><div><span>02</span><p><strong>Clear by design.</strong> Every page has a job. We turn complicated offerings into an experience people can move through with confidence.</p></div><div><span>03</span><p><strong>Here after launch.</strong> A website should keep working for you. That’s why support and practical next steps are part of the relationship.</p></div></div>
        </section>
      </main>
      <footer className="team-footer"><BrandWordmark className="team-footer-brand" /><a href={siteConfig.contact.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={15} /> Start a conversation</a><a href="/">Back to home <ArrowUpRight size={15} /></a></footer>
    </div>
  );
}
