import CtaStrip from "../../components/CtaStrip";
import { HeartHandshake, Mail, MapPin, MessageSquare, Phone, Rocket, Target } from "lucide-react";
import Faq from "../../components/Faq";
import CareerForm from "../../components/CareerForm";
import { company } from "../../lib/data";
import { lifeDay, lifeMoments, lifeValues } from "../../lib/more-data";

export const metadata = {
  title: "Life at BizBein",
  description: "What it is like to work at BizBein InfoTech in Zirakpur: culture, values and a typical day.",
};

const faqs = [
  ["Where is the office?", "On VIP Road, Zirakpur, Punjab."],
  ["How can I join the team?", "Check the Careers page for jobs and the Internships page for internships."],
  ["What are the working hours?", "Core hours are 11 to 4, and you organise the rest."],
  ["What does a typical day look like?", "A short stand-up, focus time, lunch together, afternoon reviews and a wrap-up."],
  ["How does the team learn?", "A short Friday session with a demo, a tool or a talk."],
  ["Which festivals do you celebrate?", "Diwali, Lohri and Baisakhi are celebrated together at the office."],
  ["Are there team outings?", "Yes, a day out every quarter."],
  ["Is there a learning budget?", "Courses and certifications that help your role are reimbursed."],
];

const valueIcons = [Target, Rocket, MessageSquare, HeartHandshake];

const officePhotos = [
  ["reception", "Where you are welcomed", "Our front desk is the first stop for visitors and new enquiries.", "A receptionist going through papers with a visitor at the front desk"],
  ["calling-desks", "Conversations with clients", "Headsets on, the team takes calls and keeps records up to date.", "Team members wearing headsets at a row of cubicle desks"],
  ["workstations", "Room to concentrate", "Partitioned desks give everyone their own space to get through the day’s work.", "Team members typing on laptops at partitioned workstations"],
  ["focused-work", "Heads down, getting it done", "A quiet desk for planning, follow-ups and detailed work.", "A woman working on a laptop at an office desk"],
];

export default function LifePage() {
  return (
    <main>
      <section className="wrap sec !pb-0 text-center">
        <h1 className="h1 dh"><span>Life at BizBein</span></h1>
        <p className="lead mx-auto">
          A small team that learns together, ships real work and enjoys the day.
          Our days start with a short stand-up and leave room for focus time, lunch together and afternoon reviews.
          Everyone is encouraged to ask questions, share ideas and take ownership of what they build.
        </p>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>Inside our office</span></h2>
        <p className="lead mx-auto text-center">A look at where we meet, call, build and learn on VIP Road, Zirakpur.</p>

        <figure className="m-0 mt-8 grid overflow-hidden rounded-3xl bg-[#1e263d] lg:grid-cols-[1.6fr_1fr]">
          <img src="/images/life/team-room.jpg" alt="Six team members working on laptops around a meeting table" width={1400} height={788} className="h-full w-full object-cover" />
          <figcaption className="flex flex-col justify-center p-6 sm:p-8">
            <h3 className="!m-0 !text-2xl !text-white">Working side by side</h3>
            <p className="mb-0 mt-3 !text-white">
              Around one table, people can share screens, ask for a second opinion and solve problems together.
            </p>
          </figcaption>
        </figure>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {officePhotos.map(([file, title, text, alt]) => (
            <figure key={file} className="m-0 overflow-hidden rounded-2xl border-2 border-[#f8b50e]">
              <img src={`/images/life/${file}.jpg`} alt={alt} width={1400} height={788} loading="lazy" className="aspect-video w-full object-cover" />
              <figcaption className="p-5">
                <h3 className="!m-0 !text-xl">{title}</h3>
                <p className="m-0 mt-2">{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>What we value</span></h2>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {lifeValues.map(([t, d], i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <li key={t} className="rounded-2xl border-2 border-[#f8b50e] p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="!mb-2 !mt-4 !text-lg">{t}</h3>
                <p className="m-0">{d}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>A typical day</span></h2>
        <ol className="m-0 grid list-none gap-6 rounded-3xl bg-[#1e263d] p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-5">
          {lifeDay.map(([time, t, d]) => (
            <li key={time} className="border-t-4 border-[#f8b50e] pt-4">
              <b className="text-2xl text-[#f8b50e]">{time}</b>
              <h3 className="!mb-2 !mt-1 !text-lg !text-white">{t}</h3>
              <p className="m-0 !text-white">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap sec">
        <h2 className="dh"><span>Beyond the work</span></h2>
        <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2">
          {lifeMoments.map(([t, d]) => (
            <li key={t} className="overflow-hidden rounded-2xl border-2 border-[#f8b50e] text-center">
              <h3 className="!m-0 bg-[#1e263d] px-5 py-4 !text-xl !text-white">{t}</h3>
              <p className="m-0 p-5">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec !pt-0" id="apply">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="!mb-3 !mt-0">Talk to our team</h2>
            <p className="lead !mt-0">
              Have a question about a role or internship? Call or email us, or send your details using the form.
            </p>
            <ul className="m-0 mt-6 grid list-none gap-4 p-0">
              {[
                [Phone, "Call us", company.phone, `tel:${company.phone.replace(/[^+\d]/g, "")}`],
                [Mail, "Email us", company.email, `mailto:${company.email}`],
                [MapPin, "Visit us", company.address],
              ].map(([Icon, label, value, href]) => (
                <li key={label} className="flex items-center gap-4 rounded-2xl border border-[#d9ddea] p-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 break-words">
                    <b className="block">{label}</b>
                    {href ? <a className="textlink" href={href}>{value}</a> : <span>{value}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <CareerForm title="Apply to join our team" />
        </div>
      </section>

      <Faq items={faqs} />

      <CtaStrip
        title="Come Build With Us"
        text="Jobs and internships are open now."
        href="/careers"
        label="View Careers"
        href2="/internships"
        label2="View Internships"
      />
    </main>
  );
}
