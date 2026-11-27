
"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="bg-[#F7F5EF] px-6 py-24 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#A3A878]">
            Let&apos;s work together
          </p>

          <h2 className="text-4xl font-semibold leading-tight text-[#344332] md:text-6xl">
            Have a project
            <br />
            in mind?
          </h2>

          <p className="mt-6 text-[#666B5E]">
            Tell us about your idea. We would love to help you
            create something meaningful.
          </p>
        </div>

        <div className="rounded-3xl bg-[#DCDCCB] p-8 md:p-10">
          {submitted ? (
            <div className="py-12 text-center">
              <h3 className="text-3xl font-semibold text-[#344332]">
                Thank you!
              </h3>
              <p className="mt-4 text-[#666B5E]">
                Your message was submitted successfully.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-[#F7F5EF] px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-xl bg-[#F7F5EF] px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your project"
                  className="w-full resize-none rounded-xl bg-[#F7F5EF] px-4 py-3 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#344332] px-6 py-4 text-white transition hover:bg-[#4B5B46]"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
