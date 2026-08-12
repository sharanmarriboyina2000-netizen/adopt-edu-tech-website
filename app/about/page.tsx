import Navbar from "@/components/Navbar";

const values = [
  {
    number: "01",
    title: "Practical Learning",
    description:
      "We focus on learning by doing through practical exercises, assignments and real-world projects.",
  },
  {
    number: "02",
    title: "Industry Skills",
    description:
      "Our programs focus on technologies and skills that are relevant to today's evolving technology industry.",
  },
  {
    number: "03",
    title: "Career Focus",
    description:
      "We help learners move beyond theoretical knowledge and develop skills that support their career goals.",
  },
  {
    number: "04",
    title: "Continuous Growth",
    description:
      "We encourage learners to keep learning, experimenting and improving throughout their professional journey.",
  },
];

const domains = [
  "Artificial Intelligence",
  "Data Science",
  "Machine Learning",
  "Web Development",
  "Data Analytics",
  "Cyber Security",
];

const certifications = [
  {
    title: "AICTE Approved",
    description:
      "Recognized educational and training ecosystem supporting technology-focused learning.",
    short: "AI",
  },
  {
    title: "ISO Registered",
    description:
      "Committed to maintaining structured processes and quality-focused operations.",
    short: "ISO",
  },
  {
    title: "MSME Certified",
    description:
      "Registered as a Micro, Small and Medium Enterprise.",
    short: "MSME",
  },
];

export default function AboutPage() {
  const whatsappNumber = "918688925664";

  const whatsappMessage =
    "Hello ADOPT EDU TECH, I would like to know more about your courses and programs.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 pb-24 pt-36 text-white lg:px-8">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              About ADOPT EDU TECH
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Empowering learners
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                for a changing world.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              ADOPT EDU TECH is focused on helping students and aspiring
              professionals develop practical technology skills through
              structured learning, projects, internships and career-focused
              programs.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/courses"
                className="rounded-full bg-white px-7 py-3.5 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Courses
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Talk to Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          COMPANY INTRO
      ========================================================= */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              Learning designed around real skills.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Technology is changing rapidly, and the skills required to
              succeed are changing with it. ADOPT EDU TECH was created with
              a simple goal: make technology learning more practical,
              accessible and career-oriented.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              We provide structured programs across areas such as Artificial
              Intelligence, Data Science, Machine Learning, Web Development,
              Data Analytics and Cyber Security.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Our approach combines learning with practice, projects and
              continuous guidance so that learners can gradually build
              confidence and develop meaningful technical skills.
            </p>
          </div>

          {/* VISUAL CARD */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-blue-100 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    ADOPT EDU TECH
                  </p>

                  <h3 className="mt-2 text-3xl font-bold">
                    Learn. Build. Grow.
                  </h3>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 text-xl font-black">
                  A
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">
                    Learning
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    Practical
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">
                    Focus
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    Career
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">
                    Approach
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    Project-Based
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-400">
                    Community
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    Learner First
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
                <p className="text-sm text-blue-300">
                  Our approach
                </p>

                <p className="mt-2 font-semibold">
                  Learn the concept → Practice → Build → Improve
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          MISSION & VISION
      ========================================================= */}
      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Mission */}
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 font-bold">
                M
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
                Our Mission
              </p>

              <h2 className="mt-4 text-3xl font-bold">
                Make practical technology education accessible.
              </h2>

              <p className="mt-5 leading-8 text-slate-300">
                Our mission is to help learners develop practical,
                industry-relevant technology skills through structured
                education, hands-on projects and career-oriented learning.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                V
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Our Vision
              </p>

              <h2 className="mt-4 text-3xl font-bold">
                Create confident, future-ready professionals.
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                We envision an ecosystem where learners can continuously
                develop relevant skills, gain practical experience and
                confidently pursue opportunities in the technology industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUR VALUES
      ========================================================= */}
      <section className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              What We Believe
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Our learning philosophy.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Everything we build is centered around helping learners
              turn knowledge into practical capability.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.number}
                className="rounded-3xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-sm font-extrabold text-blue-600">
                  {value.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          DOMAINS
      ========================================================= */}
      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Technology Domains
              </p>

              <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
                Learn the technologies shaping tomorrow.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Our programs cover high-demand technology domains,
                allowing learners to choose a path that aligns with
                their interests and career goals.
              </p>

              <a
                href="/courses"
                className="mt-8 inline-flex rounded-full bg-slate-950 px-7 py-3.5 font-bold text-white transition hover:bg-blue-700"
              >
                Explore All Courses →
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {domains.map((domain, index) => (
                <a
                  key={domain}
                  href="/courses"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <span className="font-bold text-slate-800 group-hover:text-blue-700">
                    {domain}
                  </span>

                  <span className="ml-auto text-slate-400 group-hover:text-blue-600">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CERTIFICATIONS
      ========================================================= */}
      <section className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Credentials
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Built with credibility in mind.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              We are committed to building a structured and trustworthy
              learning ecosystem for our students.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {certifications.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 font-bold text-white">
                  {item.short}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-500">
            Please refer to the respective official documentation and
            registration records for verification of applicable
            approvals and certifications.
          </p>
        </div>
      </section>

      {/* =========================================================
          CTA
      ========================================================= */}
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Start Learning
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">
            Build skills that move your career forward.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Explore our programs, find your learning path and start
            building practical technology skills.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/courses"
              className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Explore Courses →
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Talk to Our Team
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="border-t border-slate-200 bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-bold">
              ADOPT EDU TECH
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Learn. Build. Grow.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 ADOPT EDU TECH. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}