import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, Check, CheckCircle2, ChevronRight,
  Code2, Globe2, Headphones, Laptop, LockKeyhole, Monitor, ShieldCheck, Users, Wifi, Zap
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { FAQAccordion } from "@/components/faq-accordion";
import { WaitlistForm } from "@/components/waitlist-form";
import { TrackSection } from "@/components/track-section";
import { CONTACT_EMAIL } from "@/lib/site-config";

const useCases = [
  { icon: BriefcaseBusiness, title: "Remote professionals", description: "Work with compatible tools and workflows from a remote desktop when your role permits it." },
  { icon: Laptop, title: "Freelancers", description: "Keep a remote workspace available for client tasks that benefit from a separate computer." },
  { icon: Headphones, title: "Virtual assistants", description: "Use compatible productivity and communication applications available on the remote host." },
  { icon: Code2, title: "Developers & digital creators", description: "Access supported development or creative applications installed on the host computer." },
  { icon: Users, title: "Online entrepreneurs", description: "Manage suitable online work from a remote desktop, subject to each service&apos;s terms." },
  { icon: Globe2, title: "International client work", description: "Connect to a remote computing environment for workflows agreed with your clients." }
];

const steps = [
  { number: "01", icon: Users, title: "Join the waitlist", description: "Share your email, phone number and location so we know where interest is growing." },
  { number: "02", icon: CheckCircle2, title: "Get launch updates", description: "We&apos;ll share important updates as early access and availability take shape." },
  { number: "03", icon: Monitor, title: "Confirm your setup", description: "Before onboarding, we&apos;ll help confirm device compatibility and service details." },
  { number: "04", icon: Zap, title: "Connect remotely", description: "When access opens, connect to your UK-hosted workspace from a supported device." }
];

export function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid-pattern" aria-hidden="true" />
          <div className="container hero-container">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> BUILT FOR THE KENYAN HUSTLE</div>
              <h1 className="hero-h1" aria-label="Hustle yako haina boundaries. Upgrade your workspace.">
                <span className="hero-line hero-line-white">HUSTLE YAKO</span>
                <span className="hero-line hero-line-white">HAINA</span>
                <span className="hero-line hero-line-gold">BOUNDARIES<span className="hero-period">.</span></span>
                <span className="hero-line hero-line-accent">UPGRADE YOUR</span>
                <span className="hero-line hero-line-accent">WORKSPACE.</span>
              </h1>
              <p className="hero-lede">Your ambition is global. Access a UK-hosted computer remotely from Kenya using your own supported device.</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#waitlist">Join the Waitlist <ArrowRight size={17} /></a>
                <a className="button button-ghost" href="#how-it-works">See how it works <ArrowRight size={17} /></a>
              </div>
              <div className="hero-proof">
                <div className="proof-icon"><Globe2 size={17} /></div>
                <p><strong>Your Global Workspace</strong><span>Right here in Kenya.</span></p>
              </div>
            </div>

            <div className="hero-art" aria-label="Remote-work visual showing a professional and a desktop preview">
              <div className="hero-art-glow" />
              <div className="hero-photo-frame">
                <Image
                  src="/horizon-hero.webp"
                  alt="A Kenyan professional working at a laptop in a home workspace"
                  fill priority sizes="(max-width: 900px) 100vw, 50vw" className="hero-photo"
                />
                <div className="photo-shade" />
                <div className="photo-label"><span className="live-dot" /> YOUR NEXT WORKSPACE</div>
              </div>
              <div className="desktop-preview">
                <div className="desktop-preview-top"><span className="window-dots"><i /><i /><i /></span><span><span className="preview-flag">UK</span> REMOTE DESKTOP</span><span className="preview-status">PREVIEW</span></div>
                <div className="desktop-preview-body"><div className="preview-sidebar"><span /><span /><span /><span /></div><div className="preview-content"><div className="preview-title-line" /><div className="preview-line wide" /><div className="preview-line" /><div className="preview-cards"><i /><i /><i /></div></div></div>
                <div className="preview-footer"><LockKeyhole size={12} /> Illustrative remote desktop visual</div>
              </div>
              <div className="hero-location-pill"><span className="location-pulse" /><span><strong>United Kingdom</strong><small>Computer hosting location</small></span><Globe2 size={20} /></div>
            </div>
          </div>
          <div className="hero-bottom container"><span>REMOTE COMPUTER ACCESS</span><i /><span>UK-HOSTED WORKSPACE</span><i /><span>KENYAN-FRIENDLY PRICING</span></div>
        </section>

        <section className="section section-waitlist" id="waitlist">
          <div className="container waitlist-layout">
            <div className="waitlist-copy">
              <span className="eyebrow">GET IN BEFORE THE LAUNCH</span>
              <h2>Big hustle? <span>Get first in line.</span></h2>
              <p>Join the Horizon early-access list. Tell us where you&apos;re based and how you&apos;d use a UK-hosted workspace. We&apos;ll keep you updated as availability opens.</p>
              <div className="waitlist-points">
                <div><CheckCircle2 size={18} /><span><strong>Early-access updates</strong><small>Be among the first to hear about launch availability.</small></span></div>
                <div><CheckCircle2 size={18} /><span><strong>No payment to register</strong><small>Joining the waitlist does not start a subscription.</small></span></div>
                <div><CheckCircle2 size={18} /><span><strong>Kenya-first, location-aware</strong><small>Help us understand where demand is coming from.</small></span></div>
              </div>
            </div>
            <div className="waitlist-card">
              <div className="waitlist-card-heading"><span>HORIZON EARLY ACCESS</span><h3>Save your spot.</h3><p>Just a few details and you&apos;re on the list.</p></div>
              <WaitlistForm />
            </div>
          </div>
        </section>

        <section className="intro-strip" aria-label="Service highlights">
          <div className="container intro-strip-inner">
            <div><span className="strip-icon"><Globe2 size={18} /></span><span><strong>UK-based computer</strong><small>Hosted in the United Kingdom</small></span></div>
            <div><span className="strip-icon"><Monitor size={18} /></span><span><strong>Remote desktop access</strong><small>Connect from a supported device</small></span></div>
            <div><span className="strip-icon"><BadgeCheck size={18} /></span><span><strong>KES 2,500 / month</strong><small>One straightforward monthly plan</small></span></div>
          </div>
        </section>

        <section className="section section-problem" id="the-problem">
          <div className="container">
            <div className="section-heading centered"><span className="eyebrow">WE GET THE STRUGGLE</span><h2>Unataka kufanya kazi online, <span>lakini kuna kitu kinakublock?</span></h2><p>Sometimes the challenge isn&apos;t your skills or ambition. It&apos;s having access to the right computing setup for the work you need to do.</p></div>
            <div className="problem-grid">
              <article className="problem-card"><div className="problem-icon icon-blue"><Globe2 size={25} /></div><span className="card-kicker">01 / THE DISTANCE</span><h3>The overseas computer problem</h3><p>Una opportunity, lakini the computer or workspace you need iko mbali? You need a way to operate the actual computer remotely.</p><div className="card-bottom-line" /></article>
              <article className="problem-card"><div className="problem-icon icon-gold"><Wifi size={25} /></div><span className="card-kicker">02 / THE WORKFLOW</span><h3>When a network route isn&apos;t enough</h3><p>A VPN or proxy can route traffic, but it doesn&apos;t normally give you a complete computer to use. Sometimes you need the desktop itself.</p><div className="card-bottom-line" /></article>
              <article className="problem-card"><div className="problem-icon icon-purple"><Users size={25} /></div><span className="card-kicker">03 / THE DEPENDENCE</span><h3>Always relying on someone abroad</h3><p>Unamtext cousin wako UK kila saa awashe laptop? A properly set-up remote workspace gives you a more direct way to connect.</p><div className="card-bottom-line" /></article>
            </div>
            <p className="problem-ending">Your work setup shouldn&apos;t be the thing holding you back.</p>
          </div>
        </section>

        <section className="section section-solution" id="why-horizon">
          <div className="container solution-grid">
            <div className="solution-visual">
              <div className="solution-orbit orbit-one" />
              <div className="solution-orbit orbit-two" />
              <div className="solution-monitor">
                <div className="solution-monitor-top"><span /><span /><span /><b>HORIZON WORKSPACE</b></div>
                <div className="solution-screen">
                  <div className="screen-sidebar"><i /><i /><i /><i /></div>
                  <div className="screen-main">
                    <span className="screen-welcome">Welcome to your workspace</span>
                    <span className="screen-subline" />
                    <div className="screen-window"><div /><div /><div /></div>
                    <div className="screen-taskbar"><i /><i /><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="solution-monitor-neck" />
              <div className="solution-monitor-base" />
              <div className="solution-location"><Globe2 size={16} /> HOSTED IN THE UK</div>
              <div className="solution-device"><Laptop size={17} /> YOUR DEVICE IN KENYA</div>
            </div>
            <div className="solution-copy"><span className="eyebrow">MEET HORIZON WORKSPACES</span><h2>Not just a new connection. <span>A whole computer to work from.</span></h2><p>Horizon Workspaces provides remote access to a computer hosted in the United Kingdom. Connect from Kenya and interact with its desktop through your own supported device.</p>
              <ul className="check-list">
                <li><CheckCircle2 size={19} /><span><strong>UK-based computer access</strong><small>Remote access to a host computer located in the UK.</small></span></li>
                <li><CheckCircle2 size={19} /><span><strong>A remote desktop experience</strong><small>Interact with the host desktop and compatible applications.</small></span></li>
                <li><CheckCircle2 size={19} /><span><strong>Use your own supported device</strong><small>Connect from your laptop or another compatible device.</small></span></li>
                <li><CheckCircle2 size={19} /><span><strong>A clear monthly price</strong><small>One advertised plan at KES 2,500 per month.</small></span></li>
              </ul>
              <Link className="text-link" href="#waitlist">Join the waitlist <ArrowRight size={17} /></Link>
            </div>
          </div>
        </section>

        <section className="section section-how" id="how-it-works">
          <div className="container"><div className="section-heading centered"><span className="eyebrow">FOUR SIMPLE STEPS</span><h2>From first hello to <span>your remote workspace.</span></h2><p>No confusing promises. Just a clear onboarding process so you know what you&apos;re signing up for.</p></div>
            <div className="steps-grid">{steps.map((step, index) => { const Icon = step.icon; return <article className="step-card" key={step.number}><div className="step-top"><span>{step.number}</span><div className="step-icon"><Icon size={21} /></div></div><h3>{step.title}</h3><p>{step.description}</p>{index < steps.length - 1 && <ChevronRight className="step-arrow" size={20} />}</article>; })}</div>
            <div className="center-action"><a className="button button-primary" href="#waitlist">Join the waitlist <ArrowRight size={17} /></a></div>
          </div>
        </section>

        <section className="section section-compare" id="comparison">
          <div className="container"><div className="section-heading centered"><span className="eyebrow">UNDERSTAND THE DIFFERENCE</span><h2>VPN pekee haitoshi? <span>Here&apos;s a different approach.</span></h2><p>These tools solve different problems. The key difference is whether you&apos;re routing a connection or remotely operating a computer.</p></div>
            <div className="comparison-wrap"><div className="comparison-table" role="table" aria-label="Comparison of VPN, proxy and Horizon Workspaces">
              <div className="comparison-row comparison-head" role="row"><div role="columnheader">What you get</div><div role="columnheader">VPN</div><div role="columnheader">Proxy</div><div role="columnheader" className="horizon-column"><span>HORIZON</span><small>WORKSPACES</small></div></div>
              <div className="comparison-row" role="row"><div role="cell" className="comparison-feature">Routes network traffic</div><div role="cell"><Check className="compare-yes" size={19} /></div><div role="cell"><small className="compare-qualifier">Traffic forwarding</small></div><div role="cell" className="horizon-column"><span className="compare-no">—</span></div></div>
              <div className="comparison-row" role="row"><div role="cell" className="comparison-feature">Provides a complete remote desktop</div><div role="cell"><span className="compare-no">—</span></div><div role="cell"><span className="compare-no">—</span></div><div role="cell" className="horizon-column"><Check className="compare-yes" size={19} /></div></div>
              <div className="comparison-row" role="row"><div role="cell" className="comparison-feature">Operate applications on the host computer</div><div role="cell"><span className="compare-no">—</span></div><div role="cell"><span className="compare-no">—</span></div><div role="cell" className="horizon-column"><Check className="compare-yes" size={19} /></div></div>
              <div className="comparison-row" role="row"><div role="cell" className="comparison-feature">Access the host computer&apos;s environment</div><div role="cell"><span className="compare-no">—</span></div><div role="cell"><span className="compare-no">—</span></div><div role="cell" className="horizon-column"><Check className="compare-yes" size={19} /></div></div>
              <div className="comparison-row" role="row"><div role="cell" className="comparison-feature">Connect from your own device</div><div role="cell"><Check className="compare-yes" size={19} /></div><div role="cell"><Check className="compare-yes" size={19} /></div><div role="cell" className="horizon-column"><Check className="compare-yes" size={19} /></div></div>
            </div><p className="comparison-note">A VPN or proxy can be used alongside remote-computing tools, but neither normally provides a full remote desktop on its own. Specific capabilities depend on each provider and configuration.</p></div>
          </div>
        </section>

        <section className="section section-usecases" id="use-cases">
          <div className="container"><div className="section-heading"><span className="eyebrow">BUILT FOR THE KENYAN DIGITAL HUSTLE</span><h2>Your ambition is global. <span>Your starting point can be here.</span></h2><p>Remote-computer access can support different kinds of work when the applications, employer and platform rules allow it.</p></div>
            <div className="usecase-grid">{useCases.map((item, index) => { const Icon = item.icon; return <article className="usecase-card" key={item.title}><div className="usecase-card-top"><span className="usecase-icon"><Icon size={23} /></span><span className="usecase-index">0{index + 1}</span></div><h3>{item.title}</h3><p>{item.description}</p><span className="usecase-accent" /></article>; })}</div>
            <div className="eligibility-note"><ShieldCheck size={20} /><p><strong>Important:</strong> A UK-hosted computer does not make you a UK resident or give you work authorisation. It does not guarantee job eligibility or access to restricted platforms. Always follow employer, client and platform requirements.</p></div>
          </div>
        </section>

        <TrackSection id="pricing" eventName="pricing_section_view"><div className="section section-pricing"><div className="container pricing-layout">
          <div className="pricing-copy"><span className="eyebrow eyebrow-light">SIMPLE MONTHLY PRICING</span><h2>Premium workspace. <span>Kenyan-friendly pricing.</span></h2><p>One clear monthly price. Join the waitlist to hear when early access, compatibility details and onboarding become available.</p><div className="pricing-assurance"><CheckCircle2 size={18} /> No complicated pricing tiers</div><div className="pricing-assurance"><CheckCircle2 size={18} /> Confirm the service before you pay</div></div>
          <div className="price-card"><div className="price-card-top"><span>HORIZON MONTHLY PLAN</span><span className="price-mark"><Globe2 size={20} /></span></div><p className="price-label">Your remote workspace</p><div className="price-amount"><span>KES</span>2,500<small>/ month</small></div><p className="price-description">Get access to our UK-based computing service with a straightforward monthly subscription.</p><div className="price-divider" /><ul className="price-includes"><li><Check size={17} /> Access to a UK-hosted computer</li><li><Check size={17} /> Remote desktop connection</li><li><Check size={17} /> Onboarding instructions after setup</li></ul><p className="price-caveat">Joining the waitlist is free and does not start a subscription. Final setup and plan inclusions are confirmed before payment.</p><a className="button button-gold price-button" href="#waitlist">Join the Waitlist <ArrowRight size={18} /></a><p className="price-footnote">No payment is required to register your interest.</p></div>
        </div></div></TrackSection>

        <section className="section section-trust" id="trust"><div className="container"><div className="section-heading centered"><span className="eyebrow">NO BIG CLAIMS. JUST CLARITY.</span><h2>Your global ambition deserves <span>a transparent setup.</span></h2><p>We would rather explain exactly what the service does than promise things a remote computer cannot guarantee.</p></div>
          <div className="trust-grid"><div className="trust-item"><span><Globe2 size={23} /></span><h3>Clear hosting location</h3><p>The remote computer is hosted in the United Kingdom.</p></div><div className="trust-item"><span><Monitor size={23} /></span><h3>Know what you&apos;re accessing</h3><p>A remote desktop and compatible applications available on its host.</p></div><div className="trust-item"><span><BadgeCheck size={23} /></span><h3>Transparent onboarding</h3><p>Confirm your device, compatibility and service details before payment.</p></div><div className="trust-item"><span><Headphones size={23} /></span><h3>Talk to the team</h3><p>Ask questions and clarify the setup before choosing a subscription.</p></div></div>
          <div className="story-placeholder"><div className="story-mark">“</div><div><strong>Real customer stories belong here.</strong><p>We will publish feedback only after customers share it and give permission. No invented reviews, ratings or success statistics.</p></div><span className="story-tag">CUSTOMER STORIES</span></div>
        </div></section>

        <section className="section section-faq" id="faqs"><div className="container faq-layout"><div className="faq-intro"><span className="eyebrow">GOOD QUESTIONS. CLEAR ANSWERS.</span><h2>Before you get started, <span>let&apos;s clear a few things.</span></h2><p>Not sure whether a remote workspace is the right fit? Start here, then join the waitlist to receive early-access updates.</p><Link className="text-link" href="#waitlist">Join the waitlist <ArrowRight size={17} /></Link><div className="faq-help-card"><LockKeyhole size={20} /><span><strong>Your details matter.</strong><small>Never share passwords, one-time codes or payment PINs in a website form or message.</small></span></div></div><FAQAccordion /></div></section>

        <section className="section section-final-cta">
          <div className="container final-cta-inner">
            <span className="eyebrow eyebrow-light">YOUR NEXT MOVE STARTS HERE</span>
            <h2>Keep showing up for your hustle. <span>We&apos;ll help with the workspace.</span></h2>
            <a className="button button-gold" href="#waitlist">Get on the Waitlist <ArrowRight size={18} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Link href="/" className="brand brand-footer"><span className="brand-mark" aria-hidden="true"><span className="brand-globe" /><span className="brand-screen" /></span><span className="brand-copy"><strong>HORIZON</strong><small>WORKSPACES</small></span></Link><p>Your Global Workspace, Right Here in Kenya.</p><span className="footer-mantra">ACCESS. WORK. EARN. GROW.</span></div>
          <div className="footer-links"><div><strong>Explore</strong><a href="#how-it-works">How it works</a><a href="#why-horizon">Why Horizon</a><a href="#use-cases">Use cases</a><a href="#pricing">Pricing</a></div><div><strong>Get in touch</strong><a href="#waitlist">Join the waitlist</a>{CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : <a href="#waitlist">Join the waitlist</a>}<a href="#faqs">Frequently asked questions</a></div><div><strong>Information</strong><Link href="/privacy">Privacy notice</Link><Link href="/terms">Terms of service</Link><Link href="/cancellation">Cancellation policy</Link></div></div>
        </div><div className="footer-disclaimer">Horizon Workspaces provides remote-computer access. It does not provide immigration services, work permits, UK residency, employment placement or guarantees of job eligibility. Users remain responsible for complying with the terms of the services they access.</div><div className="footer-bottom"><span>© {new Date().getFullYear()} Horizon Workspaces. All rights reserved.</span><span>Made for ambitious work, from Kenya to the world.</span></div></div></footer>

    </>
  );
}
