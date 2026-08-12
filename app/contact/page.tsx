"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  const whatsappNumber = "918688925664";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
Hello ADOPT EDU TECH,

I would like to enquire about your training programs.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Interested Course: ${formData.course}

Message:
${formData.message || "No additional message."}
    `.trim();

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setSubmitted(true);

    window.open(whatsappLink, "_blank");
  };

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
              We're Here to Help
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Let's talk about
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                your next step.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Have questions about our courses, internships or career
              programs? Send us an enquiry and our team will help you
              find the right learning path.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT CONTENT
      ========================================================= */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">

          {/* LEFT INFORMATION */}
          <div className="lg:col-span-2">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Get In Touch
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
              Have a question?
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Whether you're looking for a course, internship,
              career guidance or registration information, our
              counsellors are ready to help.
            </p>

            {/* WHATSAPP CARD */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello ADOPT EDU TECH, I would like to know more about your courses."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block rounded-3xl border border-green-200 bg-green-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-600 text-xl text-white">
                  W
                </div>

                <div>
                  <p className="text-sm font-medium text-green-700">
                    WhatsApp Counsellor
                  </p>

                  <p className="mt-1 font-bold text-slate-900">
                    +91 86889 25664
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">
                Chat with our counsellor for course fees, batches,
                curriculum and registration information.
              </p>

              <span className="mt-4 inline-flex font-bold text-green-700">
                Start WhatsApp Chat →
              </span>
            </a>

            {/* COMPANY INFO */}
            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
                ADOPT EDU TECH
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Location
                  </p>

                  <p className="mt-1 font-semibold text-slate-800">
                    Guntur, Andhra Pradesh, India
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email
                  </p>

                  <a
                    href="mailto:info@adoptedutech.com"
                    className="mt-1 block font-semibold text-blue-600 hover:text-blue-800"
                  >
                    info@adoptedutech.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              ENQUIRY FORM
          ===================================================== */}
          <div className="lg:col-span-3">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl md:p-10">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                  Course Enquiry
                </p>

                <h2 className="mt-3 text-3xl font-extrabold">
                  Tell us what you're looking for.
                </h2>

                <p className="mt-3 text-slate-600">
                  Fill in your details and we'll open WhatsApp with
                  your enquiry ready to send.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-6"
              >
                {/* NAME + EMAIL */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Full Name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email Address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>
                </div>

                {/* PHONE + COURSE */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      WhatsApp / Phone *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="course"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Interested Program *
                    </label>

                    <select
                      id="course"
                      name="course"
                      required
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">
                        Select a program
                      </option>

                      <option value="Artificial Intelligence">
                        Artificial Intelligence
                      </option>

                      <option value="Data Science">
                        Data Science
                      </option>

                      <option value="Machine Learning">
                        Machine Learning
                      </option>

                      <option value="Web Development">
                        Web Development
                      </option>

                      <option value="Data Analytics">
                        Data Analytics
                      </option>

                      <option value="Cyber Security">
                        Cyber Security
                      </option>

                      <option value="Internship">
                        Internship
                      </option>

                      <option value="Career Guidance">
                        Career Guidance
                      </option>
                    </select>
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-950 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
                >
                  Send Enquiry via WhatsApp →
                </button>

                {submitted && (
                  <div className="rounded-xl bg-green-50 p-4 text-center text-sm font-semibold text-green-700">
                    Your enquiry has been prepared. WhatsApp should
                    open in a new tab.
                  </div>
                )}

                <p className="text-center text-xs leading-5 text-slate-400">
                  By submitting this enquiry, you will be redirected
                  to WhatsApp to send your details to our counsellor.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          QUICK LINKS
      ========================================================= */}
      <section className="bg-slate-50 px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Explore ADOPT EDU TECH
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Find what you're looking for.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <a
              href="/courses"
              className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                C
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Courses
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore our technology-focused learning programs.
              </p>

              <span className="mt-5 inline-flex font-bold text-blue-600 group-hover:text-blue-800">
                View Courses →
              </span>
            </a>

            <a
              href="/internships"
              className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 font-bold text-violet-700">
                I
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Internships
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Gain practical experience through structured internship
                programs.
              </p>

              <span className="mt-5 inline-flex font-bold text-blue-600 group-hover:text-blue-800">
                Explore Internships →
              </span>
            </a>

            <a
              href="/placements"
              className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 font-bold text-green-700">
                P
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Placements
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Develop career-ready skills and prepare for opportunities.
              </p>

              <span className="mt-5 inline-flex font-bold text-blue-600 group-hover:text-blue-800">
                Career Support →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Need Help Choosing?
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">
            Talk to an ADOPT EDU TECH counsellor.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Get guidance about courses, internships, batches, fees and
            the right learning path for your goals.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hello ADOPT EDU TECH, I would like to speak with a counsellor."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            WhatsApp Counsellor →
          </a>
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