import CtaStrip from "../../components/CtaStrip";
import { HeartHandshake, Mail, MapPin, MessageSquare, Phone, Rocket, Target } from "lucide-react";
import Faq from "../../components/Faq";
import CareerForm from "../../components/CareerForm";
import { company } from "../../lib/data";
import { lifeDay, lifeMoments, lifeValues, teamQuotes, showTeamQuotes } from "../../lib/more-data";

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

// Department wise. To add a photo, put it in public/images/life and set its path here.
const departments = [
  ["founder", "CEO & Founder Office", "Where our founder plans the company’s direction and meets the team.", "/images/life/ceo-office.jpg"],
  ["hr-management", "HR & Management Team", "They handle hiring and the well-being of our people, and help every team run smoothly.", "/images/life/hr-management.jpg"],
  ["projects", "Project & Decision Team", "They plan each project, set timelines and take key decisions together.", "/images/life/project-team.jpg"],
  ["developers", "Developer Team", "They design, build and test websites and software.", "/images/life/workstations.jpg"],
  ["customer-service", "Customer Service Team", "They answer client questions, share updates and help solve problems.", "/images/life/customer-service.jpg"],
  ["marketing", "Marketing Team", "They plan campaigns, create content and track how they perform.", "/images/life/marketing.jpg"],
  ["reception", "Reception", "Where we welcome visitors and help them with their enquiries.", "/images/life/reception-desk.jpg"],
  ["training", "Training Hall", "Where interns and team members learn and share new skills.", "/images/life/training-hall.jpg"],
  ["cafeteria", "Cafeteria", "Where we take a break, have lunch and chat.", "/images/life/cafeteria.jpg"],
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
        <h2 className="dh"><span>Our departments</span></h2>
        <nav aria-label="Departments" className="flex flex-wrap justify-center gap-3">
          {departments.map(([id, title]) => (
            <a key={id} href={`#${id}`} className="rounded-full border-2 border-[#f8b50e] px-4 py-2 text-sm font-bold text-[#1e263d] no-underline">{title}</a>
          ))}
        </nav>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {departments.map(([id, title, text, photo]) => (
            <figure key={id} id={id} className="m-0 scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#f8b50e]">
              {photo ? (
                <img src={photo} alt={title} loading="lazy" className="aspect-video w-full object-cover object-top" />
              ) : (
                <div className="grid aspect-video w-full place-items-center bg-[#1e263d] font-bold text-[#f8b50e]">Photo coming soon</div>
              )}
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

      {showTeamQuotes && (
        <section className="wrap sec !pb-0">
          <h2 className="dh"><span>In our team’s words</span></h2>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-5 p-0">
            {teamQuotes.map(([quote, name, role]) => (
              <li key={name} className="flex w-full flex-col items-center rounded-2xl border border-[#1e263d]/20 bg-[#fff] p-6 text-center md:w-[calc((100%-2.5rem)/3)]">
                <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-[#1e263d] text-xl font-bold text-[#f8b50e]">
                  {name.replace("Ms. ", "").charAt(0)}
                </span>
                <blockquote className="m-0 my-4">“{quote}”</blockquote>
                <p className="m-0 mt-auto font-bold text-[#1e263d]">{name}</p>
                <p className="m-0 mt-1 rounded-full bg-[#f8b50e]/20 px-3 py-1 text-sm font-bold text-[#1e263d]">{role}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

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
