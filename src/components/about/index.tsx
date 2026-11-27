import Layout from "@/styles/template/layout";

const About = () => {
  return (
    <section id="about" className="flex justify-center pt-12 pb-20">
      <Layout>
        <h2 className="border-l-2 border-neutral-500 pl-3 text-xl font-semibold tracking-tight text-neutral-100">
          About me
        </h2>

        <div className="mt-8 space-y-6">

          <p className="max-w-2xl text-base  leading-relaxed text-neutral-300">
            Outside the world of code, you’ll find me with a camera in hand 📸,
            painting my next idea 🎨, or diving into books that expand the way I
            think 📚. I also enjoy creating visual designs and grooving to my
            favorite music playlists. Stay tuned — I'll be uploading some of my
            creative work here soon!
          </p>

          <blockquote className="border-l-2 border-neutral-600 pl-4 italic text-neutral-500">
            "Create with curiosity. Build with purpose."
          </blockquote>

          <p className="max-w-2xl text-base  leading-relaxed text-neutral-300">
            I'm embracing the journey. Whether it's diving deeper into
            development, exploring design, or contributing to communities, I'm
            open to wherever my passion and opportunities lead me. I’m not
            limited to a fixed path — I believe the most exciting opportunities
            are often the ones we least expect.
          </p>
        </div>
      </Layout>
    </section>
  );
};

export default About;
