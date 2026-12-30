import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  LockKeyhole,
  Play,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import styles from "./page.module.css";
import BookingScheduler from "./BookingScheduler";

export const metadata: Metadata = {
  title: "AP Love | Jonathan G. Love",
  description:
    "Educational leadership, professional development, speaking, coaching, and resources from Jonathan G. Love.",
};

const pillars = [
  {
    number: "01",
    title: "Educational Leadership",
    description:
      "School culture and climate, instructional leadership, teacher development, restorative practices, and data-driven improvement.",
  },
  {
    number: "02",
    title: "Special Education & Advocacy",
    description:
      "Inclusive education, MTSS, special education leadership, speech-language pathology, and educational equity.",
  },
  {
    number: "03",
    title: "Entrepreneurship",
    description:
      "Building and scaling businesses, educational staffing, multiple revenue streams, and business leadership.",
  },
  {
    number: "04",
    title: "Professional & Personal Growth",
    description:
      "Accountability, consistency, career advancement, goal setting, resilience, and leadership mindset.",
  },
];

const roadmap = [
  {
    number: "01",
    title: "Website & brand foundation",
    status: "Now",
    description:
      "Establish the visual identity, professional photography, core story, newsletter, and central digital home.",
  },
  {
    number: "02",
    title: "Content & audience growth",
    status: "Next",
    description:
      "Publish leadership articles, videos, speaking updates, and practical resources for educators and organizations.",
  },
  {
    number: "03",
    title: "Courses & consulting",
    status: "Coming",
    description:
      "Launch digital products, workshops, webinars, leadership coaching, and organizational training packages.",
  },
  {
    number: "04",
    title: "Mobile platform & community",
    status: "Later",
    description:
      "Explore daily leadership lessons, goal-setting tools, resource libraries, events, and a premium membership community.",
  },
];

export default function APLoveJonathanPage() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="AP Love home">
          <span className={styles.brandMark}>AP</span>
          <span className={styles.brandName}>
            LOVE <span>JONATHAN G.</span>
          </span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#pillars">Core pillars</a>
          <a href="#roadmap">What&apos;s next</a>
          <a className={styles.navCta} href="#booking">
            Request a booking <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <div id="home">
        <section className={styles.hero}>
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} /> Jonathan G. Love
            </p>
            <h1>
              Leadership
              <br />
              <span>Beyond</span> the
              <br />
              Title.
            </h1>
            <p className={styles.heroText}>
              Educator. Executive leader. Entrepreneur. Speaker. Doctoral candidate.
              Building a platform that inspires, equips, and empowers people to lead
              with purpose and grow with intention.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.buttonPrimary} href="#pillars">
                Explore the vision <ArrowRight size={17} />
              </a>
              <a className={styles.buttonText} href="#booking">
                Speaking & consulting <ArrowUpRight size={16} />
              </a>
            </div>
            <div className={styles.heroNote}>
              <HeartHandshake size={18} />
              <span>Consistency creates culture.</span>
            </div>
          </div>

          <div className={styles.heroArt} aria-label="AP Love leadership brand">
            <div className={styles.artHalo} />
            <div className={styles.artRing}>
              <span className={styles.ringTop}>LOVE&apos;S PERSPECTIVE</span>
              <div className={styles.apSeal}>
                <span>AP</span>
                <i>✳</i>
              </div>
              <span className={styles.ringBottom}>LEAD · GROW · SERVE</span>
            </div>
            <div className={styles.artCard}>
              <span className={styles.cardIcon}><GraduationCap size={16} /></span>
              <span>
                <strong>Leadership with purpose</strong>
                <small>For people and organizations</small>
              </span>
            </div>
            <div className={styles.artCaption}>LOVE&apos;S PERSPECTIVE<br />LEADERSHIP BEYOND THE TITLE</div>
            <span className={styles.artStar} aria-hidden="true">✳</span>
          </div>
          <a className={styles.scrollCue} href="#about" aria-label="Scroll to the brand story">
            <ArrowDown size={16} />
          </a>
        </section>

        <section className={styles.mission} id="about">
          <div className={styles.sectionLabel}><span>01</span> THE BRAND VISION</div>
          <div className={styles.missionContent}>
            <p className={styles.missionLead}>
              A trusted voice in educational leadership, professional development,
              entrepreneurship, and <em>personal growth.</em>
            </p>
            <div className={styles.missionAside}>
              <p>
                AP Love is a central part of Jonathan G. Love&apos;s growing ecosystem.
                It brings together educational leadership and content while supporting
                speaking, coaching, digital courses, and future resources.
              </p>
              <a href="#pillars" className={styles.inlineLink}>
                Explore the core pillars <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className={styles.values}>
            <div><span>01</span><strong>Authentic</strong><small>Real perspective without a superficial message.</small></div>
            <div><span>02</span><strong>Purposeful</strong><small>Practical leadership rooted in intention and accountability.</small></div>
            <div><span>03</span><strong>Forward-looking</strong><small>A brand that can grow beyond any one job title.</small></div>
          </div>
        </section>

        <section className={styles.talkSection} id="pillars">
          <div className={styles.sectionHeading}>
            <div>
              <div className={styles.sectionLabel}><span>02</span> CORE PILLARS</div>
              <h2>A platform built for<br /><em>lasting impact.</em></h2>
            </div>
            <p>
              The brand connects leadership, advocacy, entrepreneurship, and personal
              growth for educators, professionals, organizations, and aspiring leaders.
            </p>
          </div>
          <div className={styles.talkGrid}>
            {pillars.map((pillar) => (
              <article className={styles.talkCard} key={pillar.number}>
                <div className={styles.talkTop}>
                  <span>{pillar.number}</span>
                  <BookOpen size={18} />
                </div>
                <p className={styles.talkCategory}>LOVE&apos;S PERSPECTIVE</p>
                <h3>{pillar.title}</h3>
                <p className={styles.talkDescription}>{pillar.description}</p>
              </article>
            ))}
          </div>
          <div className={styles.liveBanner}>
            <div className={styles.livePulse}><Radio size={18} /></div>
            <div>
              <span className={styles.liveKicker}>THE MISSION</span>
              <h3>Inspire. Equip. Empower.</h3>
            </div>
            <p>
              Achieve excellence through intentional leadership, accountability,
              consistency, and continuous growth.
            </p>
          </div>
        </section>

        <section className={styles.membership} id="platform">
          <div className={styles.memberCopy}>
            <div className={styles.sectionLabel}><span>03</span> FUTURE PLATFORM</div>
            <h2>Built to grow.<br /><em>Designed to serve.</em></h2>
            <p>
              The mobile experience will be developed after audience demand is validated
              through the website, content, newsletter, courses, and community.
            </p>
            <a className={styles.buttonPrimary} href="#roadmap">
              View the roadmap <ArrowRight size={17} />
            </a>
          </div>
          <div className={styles.memberCard}>
            <div className={styles.memberCardTop}>
              <Sparkles size={18} />
              <span>PLATFORM CONCEPT</span>
            </div>
            <h3>Leadership<br />for every day.</h3>
            <ul>
              <li><Play size={15} /> Daily leadership messages and mini-lessons</li>
              <li><Users size={15} /> Goal setting, accountability, and discussions</li>
              <li><BookOpen size={15} /> Templates, checklists, and PD courses</li>
              <li><Radio size={15} /> Events, assessments, and premium membership</li>
            </ul>
            <span className={styles.memberPrice}>Mobile application · planned for a later phase</span>
          </div>
        </section>

        <section className={styles.shop} id="roadmap">
          <div className={styles.shopHeading}>
            <div>
              <div className={styles.sectionLabel}><span>04</span> DEVELOPMENT ROADMAP</div>
              <h2>Start with purpose.<br /><em>Scale with intention.</em></h2>
            </div>
            <p>
              A phased approach gives the brand a strong foundation before expanding
              into digital products, paid community, and a national platform.
            </p>
          </div>
          <div className={styles.productGrid}>
            {roadmap.map((phase) => (
              <article className={styles.productCard} key={phase.number}>
                <div className={styles.productArt}>
                  <span>{phase.number}</span>
                  <strong>{phase.status}</strong>
                </div>
                <span className={styles.productTag}>PHASE {phase.number}</span>
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </article>
            ))}
          </div>
          <p className={styles.shopNote}>
            Planned revenue opportunities include speaking, coaching, consulting,
            workshops, courses, resources, memberships, webinars, and organizational training.
          </p>
        </section>

        <BookingScheduler />

        <section className={styles.community} id="community">
          <div className={styles.communityMark}>✳</div>
          <div className={styles.sectionLabel}><span>06</span> THE ECOSYSTEM</div>
          <h2>One vision.<br /><em>Many avenues for impact.</em></h2>
          <p>
            Love&apos;s Perspective is the personal brand. AP Love leads the educational
            content. Love Leadership supports speaking and coaching. The Love Institute
            delivers staffing, therapy, and educational solutions.
          </p>
          <a className={styles.communityLink} href="#booking">
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </section>
      </div>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#home" aria-label="AP Love home">
          <span className={styles.brandMark}>AP</span>
          <span className={styles.brandName}>LOVE <span>JONATHAN G.</span></span>
        </a>
        <p>Leadership Beyond the Title.</p>
        <span>© {new Date().getFullYear()} AP Love · Jonathan G. Love</span>
      </footer>
    </div>
  );
}
