"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [statusMsg, setStatusMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setStatusMsg("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: form.subject || `Portfolio Inquiry from ${form.name}`,
          message: form.message,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === "false")) {
        throw new Error(
          data?.message || "Unable to send message right now. Please try email directly."
        );
      }

      setStatus("success");
      setStatusMsg(
        "Your message has been sent to Suraj's inbox. Thank you for reaching out!"
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setStatusMsg(
        err instanceof Error
          ? err.message
          : "Network error while sending. Please email sk920232967@gmail.com directly."
      );
    }
  };

  return (
    <section id="contact" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="min-w-0 lg:col-span-5"
          >
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#5C5C5C] uppercase">
              <span className="inline-block h-[2px] w-6 bg-[#FF4D1C]" />
              Contact Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Have an Idea?{" "}
              <span className="font-serif font-normal italic text-[#FF4D1C]">
                Let&apos;s Build Something Amazing.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5C5C]">
              Whether it&apos;s an AI-powered application, a modern web experience, or an
              internship opportunity, I&apos;d love to hear from you.
            </p>

            {/* Contact Info Cards */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-[#F8F7F4] p-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF4D1C] text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#5C5C5C] uppercase">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate font-display text-sm font-bold text-[#111111] hover:text-[#FF4D1C] sm:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border border-black/10 bg-[#F8F7F4] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#5C5C5C] uppercase">
                    Location
                  </p>
                  <p className="font-display text-sm font-bold text-[#111111] sm:text-base">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-[32px] border border-black/10 bg-[#F8F7F4] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.04)] sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-bold tracking-wider text-[#111111] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#5C5C5C]/60 focus:border-[#FF4D1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-bold tracking-wider text-[#111111] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#5C5C5C]/60 focus:border-[#FF4D1C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-bold tracking-wider text-[#111111] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="AI Project Collaboration / Internship Inquiry"
                  className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#5C5C5C]/60 focus:border-[#FF4D1C] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-bold tracking-wider text-[#111111] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your idea, project, or opportunity..."
                  className="w-full resize-none rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#5C5C5C]/60 focus:border-[#FF4D1C] focus:outline-none"
                />
              </div>

              {status === "success" && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMsg}</span>
                </div>
              )}

              {status === "error" && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-500/30 bg-red-50 p-4 text-sm text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMsg}</span>
                </div>
              )}

              <div className="mt-6">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-3 rounded-full bg-[#111111] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#FF4D1C] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? "Sending..." : "Send Message"}
                    <Send className="h-4 w-4" />
                  </button>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
