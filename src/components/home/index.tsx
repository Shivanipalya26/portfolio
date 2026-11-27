import Layout from "@/styles/template/layout";
import { CalendarDays, FileText, Mail } from "lucide-react";
import footerOptions from "@/config/footer";

const iconButtonClass =
  "flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-colors duration-200 hover:border-neutral-600 hover:text-white";

const socialOptions = footerOptions.filter((option) => option.title !== "Mail");

const HomeSection = () => {
  return (
    <section id="home" className="flex justify-center">
      <Layout>
        <div className="pt-20 md:pt-20">
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-100">
                  Shivani
                </h1>
                <h1 className="mt-2 text-neutral-400 tracking-wide">
                  Software Engineer <span className="text-neutral-400">·</span>{" "}
                  Building Products
                </h1>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {socialOptions.map(({ title, href, icon }) => (
                  <a
                    key={title}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={title}
                    className={`${iconButtonClass} [&_svg]:h-[18px] [&_svg]:w-[18px]`}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <h1 className="tracking-widest">
              I'm always interested in exploring new ideas, working across
              different areas of technology, and turning ideas into working
              products."
            </h1>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://cal.com/shivani-palya/15min"
                className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-4 py-2.5 text-sm font-medium text-black transition-all duration-200 hover:border-neutral-500 hover:bg-neutral-200 hover:text-grey-900"
              >
                <CalendarDays size={16} strokeWidth={1.7} />
                Schedule a call
              </a>
              <div className="flex items-center gap-1">
                <a
                  href="mailto:shivanipalya55@gmail.com"
                  className="relative inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors duration-200 hover:text-white after:absolute after:bottom-1 after:left-4 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-[calc(100%-2rem)]"
                >
                  <Mail size={16} strokeWidth={1.7} />
                  Email me
                </a>
                <a
                  href="/resume.pdf"
                  className="relative inline-flex items-center gap-2 -ml-3 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors duration-200 hover:text-white after:absolute after:bottom-1 after:left-4 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-[calc(100%-2rem)]"
                >
                  <FileText size={16} strokeWidth={1.7} />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </section>
  );
};

export default HomeSection;
