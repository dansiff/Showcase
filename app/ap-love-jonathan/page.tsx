import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Heart,
  HeartHandshake,
  LockKeyhole,
  Play,
  Radio,
  Sparkles,
} from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AP Love Jonathan | Lead with Love",
  description:
    "A community-centered home for AP Love Jonathan's talks, live events, books, and coaching.",
};

const talks = [
  {
    number: "01",
    category: "Leadership · 18 min",
    title: "The Power of Showing Up",
    description:
      "Small acts of consistency can change the culture of a school, a team, and a neighborhood.",
    label: "Watch the talk",
    icon: Play,
  },
  {
    number: "02",
    category: "Community · 24 min",
    title: "A Village Is Built on Purpose",
    description:
      "A practical conversation about turning good intentions into meaningful service.",
    label: "Members get access",
    icon: LockKeyhole,
  },
  {
    number: "03",
    category: "Live seminar · Coming up",
    title: "Leading with Love",
    description:
      "Join Jonathan live for an honest conversation about the leaders our communities need.",
    label: "Save your seat",
    icon: Radio,
  },
];

export default function APLoveJonathanPage() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="AP Love Jonathan home">
          <span className={styles.brandMark}>AP</span>
          <span className={styles.brandName}>
            LOVE <span>JONATHAN</span>
          </span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#story">The mission</a>
          <a href="#talks">Talks & live</a>
          <a href="#community">Community</a>
          <a className={styles.navCta} href="#booking">
            Book Jonathan <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <div id="home">
        <section className={styles.hero}>
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} /> Educator. Speaker. Neighbor.
            </p>
            <h1>
              Lead with
              <br />
              <span>love.</span> Live with
              <br />
              purpose.
            </h1>
            <p className={styles.heroText}>
              Creating stronger schools and communities starts with showing up
              for one another. Let&apos;s make service a way of life.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.buttonPrimary} href="#talks">
                Explore the talks <ArrowRight size={17} />
              </a>
              <a
                className={styles.buttonText}
                href="https://brilliant-speech.ai.studio/"
                target="_blank"
                rel="noreferrer"
              >
                Try the speech app <ArrowUpRight size={16} />
              </a>
            </div>
            <div className={styles.heroNote}>
              <HeartHandshake size={18} />
              <span>For the people. For the neighborhood. For what&apos;s next.</span>
            </div>
          </div>

          <div className={styles.heroArt} aria-label="AP Love Jonathan community leadership">
            <div className={styles.artHalo} />
            <div className={styles.artRing}>
              <span className={styles.ringTop}>SERVICE IS THE SUPERPOWER</span>
              <div className={styles.apSeal}>
                <span>AP</span>
                <i>✳</i>
              </div>
              <span className={styles.ringBottom}>LEAD · INSPIRE · LIFT</span>
            </div>
            <div className={styles.artCard}>
              <span className={styles.cardIcon}><Heart size={16} fill="currentColor" /></span>
              <span>
                <strong>Community first</strong>
                <small>Every day. Every voice.</small>
              </span>
            </div>
            <div className={styles.artCaption}>THE EVERYDAY<br />SUPERHERO</div>
            <span className={styles.artStar} aria-hidden="true">✳</span>
          </div>
          <a className={styles.scrollCue} href="#story" aria-label="Scroll to the mission">
            <ArrowDown size={16} />
          </a>
        </section>

        <section className={styles.mission} id="story">
          <div className={styles.sectionLabel}><span>01</span> THE WHY</div>
          <div className={styles.missionContent}>
            <p className={styles.missionLead}>
              The strongest communities aren&apos;t built by superheroes.
              They&apos;re built when <em>we show up for each other.</em>
            </p>
            <div className={styles.missionAside}>
              <p>
                As an assistant principal, Jonathan sees the power of care,
                connection, and high expectations every day. This is a place to
                share those lessons—and invite more people into the work.
              </p>
              <a href="#community" className={styles.inlineLink}>
                Meet the mission <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className={styles.values}>
            <div><span>01</span><strong>Lead with empathy</strong><small>Listen first. See the whole person.</small></div>
            <div><span>02</span><strong>Serve with intention</strong><small>Turn care into action that lasts.</small></div>
            <div><span>03</span><strong>Grow together</strong><small>Make room for every voice to rise.</small></div>
          </div>
        </section>

        <section className={styles.talkSection} id="talks">
          <div className={styles.sectionHeading}>
            <div>
              <div className={styles.sectionLabel}><span>02</span> THE MESSAGE</div>
              <h2>Ideas worth <em>showing up for.</em></h2>
            </div>
            <p>Watch a talk, join a live seminar, and bring the conversation into your community.</p>
          </div>
          <div className={styles.talkGrid}>
            {talks.map((talk) => {
              const Icon = talk.icon;
              return (
                <article className={styles.talkCard} key={talk.number}>
                  <div className={styles.talkTop}>
                    <span>{talk.number}</span>
                    <Icon size={18} />
                  </div>
                  <p className={styles.talkCategory}>{talk.category}</p>
                  <h3>{talk.title}</h3>
                  <p className={styles.talkDescription}>{talk.description}</p>
                  <a className={styles.talkLink} href="#membership">
                    {talk.label} <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
          <div className={styles.liveBanner}>
            <div className={styles.livePulse}><Radio size={18} /></div>
            <div>
              <span className={styles.liveKicker}>THE FRONT ROW</span>
              <h3>Be there for the next conversation.</h3>
            </div>
            <p>Member-only live seminars, replays, and a community that keeps the conversation going.</p>
            <a className={styles.buttonLight} href="#membership">Explore access <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className={styles.membership} id="membership">
          <div className={styles.memberCopy}>
            <div className={styles.sectionLabel}><span>03</span> COME CLOSER</div>
            <h2>Keep growing.<br /><em>Keep giving.</em></h2>
            <p>
              A home for the curious, the committed, and the community-minded.
              Get the tools and conversations to bring your best to the people around you.
            </p>
            <a className={styles.buttonPrimary} href="#booking">
              Discover the community <ArrowRight size={17} />
            </a>
          </div>
          <div className={styles.memberCard}>
            <div className={styles.memberCardTop}>
              <Sparkles size={18} />
              <span>THE GOOD WORK CLUB</span>
            </div>
            <h3>Make room<br />to become.</h3>
            <ul>
              <li><Play size={15} /> New talks + full event replays</li>
              <li><Radio size={15} /> Live member seminars with Jonathan</li>
              <li><BookOpen size={15} /> Practical leadership resources</li>
              <li><HeartHandshake size={15} /> A community committed to service</li>
            </ul>
            <a href="#booking" className={styles.memberJoin}>Get on the list <ArrowRight size={16} /></a>
            <span className={styles.memberPrice}>Membership concept · details coming soon</span>
          </div>
        </section>

        <section className={styles.shop} id="shop">
          <div className={styles.shopHeading}>
            <div>
              <div className={styles.sectionLabel}><span>04</span> TAKE THE MESSAGE WITH YOU</div>
              <h2>Good words.<br /><em>Good work.</em></h2>
            </div>
            <p>A concept shop for the books, tools, and everyday reminders that keep the mission moving.</p>
          </div>
          <div className={styles.productGrid}>
            <article className={styles.productCard}>
              <div className={`${styles.productArt} ${styles.bookArt}`}><BookOpen size={47} /><span>LEAD<br />WITH<br />LOVE</span></div>
              <span className={styles.productTag}>BOOKS · CONCEPT</span>
              <h3>Lead with Love</h3>
              <p>A practical field guide for showing up with purpose.</p>
            </article>
            <article className={styles.productCard}>
              <div className={`${styles.productArt} ${styles.teeArt}`}><span>GOOD<br />WORK<br /><b>CLUB</b></span></div>
              <span className={styles.productTag}>APPAREL · CONCEPT</span>
              <h3>Good Work Club tee</h3>
              <p>Wear the reminder. Share the spirit of service.</p>
            </article>
            <article className={styles.productCard}>
              <div className={`${styles.productArt} ${styles.journalArt}`}><span>SHOW<br />UP.</span><Heart size={20} /></div>
              <span className={styles.productTag}>TOOLS · CONCEPT</span>
              <h3>The Everyday Hero journal</h3>
              <p>Prompts to turn good intentions into daily action.</p>
            </article>
          </div>
          <p className={styles.shopNote}>Product concepts shown for demonstration. Shop and checkout can be added when ready.</p>
        </section>

        <section className={styles.booking} id="booking">
          <div className={styles.bookingStamp}>BRING<br />THE GOOD<br />WORK HERE</div>
          <div className={styles.bookingContent}>
            <div className={styles.sectionLabel}><span>04</span> LET&apos;S MAKE AN IMPACT</div>
            <h2>Make your next<br />event <em>mean more.</em></h2>
            <p>
              Keynotes, school assemblies, leadership workshops, and community
              conversations designed to move people from inspiration to action.
            </p>
            <a className={styles.buttonPrimary} href="mailto:?subject=Speaking%20inquiry%20for%20AP%20Love%20Jonathan">
              Ask about speaking <ArrowUpRight size={17} />
            </a>
          </div>
          <div className={styles.bookingDetails}>
            <div><CalendarDays size={19} /><span><strong>Schools & educators</strong><small>Build a culture where people belong.</small></span></div>
            <div><HeartHandshake size={19} /><span><strong>Teams & organizations</strong><small>Bring purpose into how you lead.</small></span></div>
            <div><BookOpen size={19} /><span><strong>Coaching & workshops</strong><small>Practical growth for people who serve.</small></span></div>
          </div>
        </section>

        <section className={styles.community} id="community">
          <div className={styles.communityMark}>✳</div>
          <div className={styles.sectionLabel}><span>05</span> THE CALL TO ACTION</div>
          <h2>Be somebody&apos;s<br /><em>everyday hero.</em></h2>
          <p>One conversation. One act of service. One more person who knows they matter.</p>
          <a className={styles.communityLink} href="https://brilliant-speech.ai.studio/" target="_blank" rel="noreferrer">
            Find your voice with the speech app <ArrowUpRight size={16} />
          </a>
        </section>
      </div>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#home" aria-label="AP Love Jonathan home">
          <span className={styles.brandMark}>AP</span>
          <span className={styles.brandName}>LOVE <span>JONATHAN</span></span>
        </a>
        <p>Lead with love. Serve with purpose.</p>
        <span>© {new Date().getFullYear()} AP Love Jonathan · Website concept</span>
      </footer>
    </div>
  );
}
