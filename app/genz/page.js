import "@fontsource-variable/bricolage-grotesque";
import Link from "next/link";
import Faq from "../../components/Faq";
import IdeaMachine from "./IdeaMachine";
import Hooks from "./Hooks";
import VibeCheck from "./VibeCheck";
import Captions from "./Captions";
import Sticker from "./Sticker";
import s from "./genz.module.css";

export const metadata = {
  title: "Socially Unhinged: Gen Z Social Media Ideas",
  description:
    "Gen Z content and marketing ideas for brands: Reel formats, campaign ideas, what to stop doing. No boring corporate talk.",
  alternates: { canonical: "/genz" },
};

const plays = [
  ["POV Reels", "Film it like the viewer IS the customer. “POV: you found the cafe that doesn’t gatekeep its wifi password.” Instant main character energy."],
  ["Behind the scenes", "Show the chaos fr. Packing orders, the 3rd retake, the office chai break. Raw > polished, every single time."],
  ["Creators over celebs", "A small local creator who actually uses your stuff hits harder than a big face reading a script. Trust is the whole game bestie."],
  ["Let the comments cook", "Reply to comments with videos. Your audience is literally handing you free content ideas, don’t leave them on read."],
  ["Run it as a series", "“Day 7 of fixing our menu until y’all approve.” People follow for the next episode, not a random one-off."],
  ["Social search is real", "Gen Z searches Insta and YouTube like it’s Google. Put real words in captions and on screen, like “best momos in Zirakpur”."],
];

const week = [
  ["Mon", "Intro reel", "Who you are in 15 seconds"],
  ["Tue", "Behind the scenes", "Film the real prep"],
  ["Wed", "Story poll", "Let followers pick"],
  ["Thu", "Quick tip", "Teach one useful thing"],
  ["Fri", "Customer moment", "Repost, with permission"],
  ["Sat", "Trend remix", "Your spin on a fresh sound"],
  ["Sun", "Comment replies", "Answer with video"],
];

const icks = [
  ["Hard selling in every post", "Entertain first, sell second"],
  ["Stock photos of fake handshakes", "Your actual team, actual phone camera"],
  ["Jumping on a trend 3 weeks late", "Post it this week or skip it"],
  ["Stuffing 5 slang words in one caption", "One, max. Otherwise it’s cringe"],
];

const socials = [
  ["Content calendar", "Your month, planned. No more 9 pm “what do we post today?” panic."],
  ["Reels, posts & stories", "We design and schedule them, with captions and hashtags that make sense."],
  ["Comments & DMs", "We reply so your audience never feels ghosted."],
  ["Meta & Google ads", "Put budget behind what works and reach people likely to buy."],
  ["Landing pages & tracking", "See which ad actually brought the enquiry. Receipts, not vibes."],
  ["Monthly report", "Reach, engagement, followers and leads, in plain language."],
];

const faqs = [
  ["What is Socially Unhinged?", "Our page of Gen Z social media ideas for brands."],
  ["Do I have to use slang in my posts?", "Nope. One word per caption, max, and only if it sounds like you."],
  ["How often should I post?", "Start with at least one short video a week."],
  ["Do I need fancy equipment?", "No. Your actual team and a phone camera work."],
  ["Do I have to be on camera?", "Not you specifically, but real faces from your team help a lot."],
  ["Are the idea and caption tools free?", "Yes. Use them right on this page."],
  ["Can BizBein run my Instagram?", "Yes. Our Instagram handling covers content, posting and replies every month."],
  ["Will my reel go viral?", "No promises. We track reach and engagement and improve from there."],
];

function Marquee({ words, reverse }) {
  return (
    <div className={`${s.marquee} ${reverse ? s.reverse : ""}`} aria-hidden="true">
      <div className={s.track}>
        {[0, 1].map((copy) => (
          <span key={copy}>{`${words} ✦ `.repeat(3)}</span>
        ))}
      </div>
    </div>
  );
}

export default function GenZPage() {
  return (
    <main className={`genz ${s.page}`}>
      <section className={s.hero}>
        <div className={`wrap ${s.heroGrid}`}>
          <div>
            <p className={s.brand}>Socially Unhinged</p>
            <h1 className={s.title}>We’re not here to blend in. We’re here to break the scroll.</h1>
            <p className={s.sub}>
              Your brand’s posts are lowkey mid. Let’s fix that with social media and marketing
              that actually slaps.
            </p>
            <a href="#plays" className={s.pill}>Show me the tea</a>
          </div>
          <IdeaMachine />
        </div>
      </section>

      <Marquee words="Break the scroll ✦ Be unhinged ✦ No boring posts" />

      <section id="plays" className={`wrap ${s.sec}`}>
        <div className={s.headRow}>
            <h2 className={s.h2}>Ideas that understood the assignment</h2>
            <Sticker name="like" />
          </div>
        <div className={s.plays}>
          {plays.map(([name, text]) => (
            <details key={name} className={s.play}>
              <summary><h3>{name}</h3></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={s.weekBand}>
        <div className={`wrap ${s.sec}`}>
          <h2 className={s.h2}>Your first 7 days, sorted</h2>
          <ol className={s.week}>
            {week.map(([day, what, how]) => (
              <li key={day}>
                <b>{day}</b>
                <h3>{what}</h3>
                <p>{how}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.hookBand}>
        <div className={`wrap ${s.sec}`}>
          <div className={s.headRow}>
              <h2 className={s.h2}>Hooks that stop the scroll</h2>
              <Sticker name="cat" />
            </div>
          <Hooks />
        </div>
      </section>

      <section className={`wrap ${s.sec}`}>
        <div className={s.headRow}>
            <h2 className={s.h2}>The ick list vs. the glow up</h2>
            <Sticker name="grumpy" />
          </div>
        <ul className={s.icks}>
          {icks.map(([bad, good]) => (
            <li key={bad}>
              <span><span className={s.sr}>Ick: </span><del>{bad}</del></span>
              <strong><span className={s.sr}>Do this instead: </span>{good}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className={`wrap ${s.sec}`}>
        <h2 className={s.h2}>Your socials, handled</h2>
        <div className={s.plays}>
          {socials.map(([name, text]) => (
            <div key={name} className={s.play}>
              <div className={s.cardHead}><h3>{name}</h3></div>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className={s.cta}>
          <Link href="/services/instagram-handling" className={s.pill}>Instagram handling</Link>
          <Link href="/services/digital-marketing" className={s.pill}>Digital marketing</Link>
        </p>
      </section>

      <section className={s.toolBand}>
        <div className={`wrap ${s.sec} ${s.tools}`}>
          <div>
            <h2 className={s.h2}>Brand vibe check</h2>
            <VibeCheck />
          </div>
          <div>
            <h2 className={s.h2}>Caption generator</h2>
            <Captions />
          </div>
        </div>
      </section>

      <Marquee words="Post it ✦ Stay weird ✦ Let the comments cook" reverse />

      <section className={s.outro}>
        <div className="wrap">
          <Sticker name="hamster" still />
          <h2 className={s.h2}>Too busy to be chronically online?</h2>
          <p>Say less. BizBein will handle your Insta, SEO and digital marketing while you run the actual business.</p>
          <Link href="/contact" className={s.pill}>Slide into our inbox</Link>
        </div>
      </section>

      <Faq items={faqs} title="Questions, no cap" />
    </main>
  );
}
