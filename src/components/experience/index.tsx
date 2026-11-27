import Layout from "@/styles/template/layout";
import { experiences, type Experience } from "@/config/experience";

const formatDate = (value: string) =>
  new Date(`${value}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const formatPeriod = ({ startDate, endDate }: Experience) =>
  `${formatDate(startDate)} - ${endDate ? formatDate(endDate) : "Present"}`;

const ExperienceItem = ({ experience }: { experience: Experience }) => {
  const isCurrent = experience.endDate === null;

  return (
    <li className="relative pb-14 pl-8 last:pb-0">
      <span
        aria-hidden="true"
        className={`absolute -left-[6.5px] top-2 h-3 w-3 rounded-full border-2 border-neutral-200 bg-neutral-950 ${
          isCurrent ? "shadow-[0_0_8px_rgba(255,255,255,0.6)]" : ""
        }`}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold tracking-tight text-neutral-100">
          {experience.company}
        </h3>
        <p className="text-sm text-neutral-400">{formatPeriod(experience)}</p>
      </div>

      <p className="mt-2 flex flex-wrap items-center gap-x-2 text-neutral-100">
        <span>{experience.role}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-neutral-600" />
        <span className="text-sm text-neutral-500">{experience.location}</span>
      </p>

      <ul className="mt-4 list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-neutral-300 marker:text-neutral-500">
        {experience.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  );
};

const Experience = () => {
  const sorted = [...experiences].sort((a, b) =>
    b.startDate.localeCompare(a.startDate)
  );

  return (
    <section id="experience" className="flex justify-center pt-12">
      <Layout>
        <h2 className="border-l-2 border-neutral-500 pl-3 text-xl font-semibold tracking-tight text-neutral-100">
          Where I've worked
        </h2>

        <ol className="ml-1.5 mt-10 border-l border-neutral-800">
          {sorted.map((experience) => (
            <ExperienceItem key={experience.id} experience={experience} />
          ))}
        </ol>
      </Layout>
    </section>
  );
};

export default Experience;
