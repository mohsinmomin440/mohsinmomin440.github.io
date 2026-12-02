"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  FileText,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { CONTACT_CONTENT, SOCIAL_LINKS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/TechIcons";
import MagneticButton from "@/components/ui/MagneticButton";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INQUIRY_TOPICS = [
  {
    id: "web",
    label: "Full Stack Web App",
    subject: "Full Stack Web Application Project",
  },
  {
    id: "mobile",
    label: "Mobile App",
    subject: "Mobile App Development (Flutter / React Native)",
  },
  {
    id: "backend",
    label: "Backend & APIs",
    subject: "Backend Architecture & REST API Integration",
  },
  {
    id: "role",
    label: "Job / Internship",
    subject: "Software Developer Opportunity",
  },
];

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please provide a brief subject (at least 3 characters).";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }
  return errors;
}

export default function ContactSection({ onOpenResume }) {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [activeTopic, setActiveTopic] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [copiedId, setCopiedId] = useState(null);
  const [copyError, setCopyError] = useState("");
  const [localTime, setLocalTime] = useState("");
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const formatIstTime = () => {
      try {
        return new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "";
      }
    };

    setLocalTime(formatIstTime());
    const interval = window.setInterval(() => {
      setLocalTime(formatIstTime());
    }, 30000);

    return () => {
      window.clearInterval(interval);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "subject") {
      setActiveTopic(null);
    }
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const handleSelectTopic = (topic) => {
    setActiveTopic(topic.id);
    setForm((prev) => ({ ...prev, subject: topic.subject }));
    if (errors.subject) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.subject;
        return next;
      });
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const handleCopy = async (id, text) => {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(null);
      setCopyError(
        "Clipboard access failed. Please select the email address and copy it manually."
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio inquiry from ${form.name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n—\n${form.name.trim()} (${form.email.trim()})`
    );
    return `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    setErrors({});
    setStatus({ type: "loading", text: "" });

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
    const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();

    if (!formspreeId && !webhookUrl) {
      setStatus({
        type: "unconfigured",
        text: "No form endpoint is configured on this static site yet (set NEXT_PUBLIC_FORMSPREE_ID or NEXT_PUBLIC_CONTACT_WEBHOOK_URL). You can send directly using your email app below.",
      });
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const endpoint = formspreeId
        ? `https://formspree.io/f/${formspreeId}`
        : webhookUrl;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
        signal: controller.signal,
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        const serverErrors = Array.isArray(payload?.errors)
          ? payload.errors
              .map((item) => item?.message)
              .filter((message) => typeof message === "string")
          : [];
        const serverMessage =
          serverErrors.join(" ") ||
          (typeof payload?.message === "string" ? payload.message : "") ||
          (typeof payload?.error === "string" ? payload.error : "");
        const details = serverMessage.trim().slice(0, 320);

        throw new Error(
          details
            ? `${details} Please try your email app below.`
            : `The message service returned HTTP ${res.status}. Please try your email app below.`
        );
      }

      setStatus({
        type: "success",
        text: "Thank you — your message was delivered successfully. I'll reply soon.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
      setActiveTopic(null);
    } catch (err) {
      setStatus({
        type: "error",
        text: controller.signal.aborted
          ? "Sending timed out after 15 seconds. Check your connection and try again, or use your email app below."
          : err instanceof Error
            ? err.message
            : "An unexpected error occurred while sending your message. Please use your email app below.",
        showEmailFallback: true,
      });
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const pdfHref = SOCIAL_LINKS.resumeUrl || SOCIAL_LINKS.resumePdf;

  const channels = [
    {
      id: "email",
      label: "Email",
      badge: "Direct",
      title: SOCIAL_LINKS.email,
      subtitle: "Click to compose or copy email",
      href: `mailto:${SOCIAL_LINKS.email}`,
      copyValue: SOCIAL_LINKS.email,
      external: false,
      actionLabel: "",
      icon: Mail,
    },
    {
      id: "github",
      label: "GitHub",
      badge: "Code",
      title: "Explore Open-Source Work",
      subtitle: "Projects, tools & source repositories",
      href: SOCIAL_LINKS.github,
      external: true,
      actionLabel: "View Profile",
      icon: GitHubIcon,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      badge: "Network",
      title: "Connect Professionally",
      subtitle: "Experience, updates & career network",
      href: SOCIAL_LINKS.linkedin,
      external: true,
      actionLabel: "Connect",
      icon: LinkedInIcon,
    },
  ];

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#243B53] placeholder:text-[#64748B]/70 transition-colors focus:bg-white focus:outline-none ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-[#E5EAF0] focus:border-[#356AE6]"
    }`;

  const messageLen = form.message.trim().length;

  return (
    <section
      id="contact"
      className="flex-1 bg-[#F8FAFC] py-14 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info & Interactive Channels */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-display text-xs font-bold tracking-[0.18em] text-[#627D98] uppercase">
              {CONTACT_CONTENT.eyebrow}
            </p>

            <h2 className="mt-2.5 font-display text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-[#243B53] sm:text-4xl">
              {CONTACT_CONTENT.heading}
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
              {CONTACT_CONTENT.supporting}
            </p>

            {/* Live Availability + IST Clock Strip */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D9E4F0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#243B53]">
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span>Open to Work &amp; Projects</span>
              </span>

              {localTime && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-white px-3 py-1.5 text-xs font-medium text-[#64748B]">
                  <Clock className="h-3.5 w-3.5 text-[#356AE6]" />
                  <span>IST {localTime}</span>
                </span>
              )}
            </div>

            {/* Interactive Contact Channel Cards */}
            <div className="mt-6 space-y-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const isCopied = copiedId === channel.id;

                return (
                  <div
                    key={channel.id}
                    className="group rounded-2xl border border-[#E5EAF0] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#627D98] hover:shadow-sm"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3.5"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9E4F0] bg-[#EAF2F8] text-[#356AE6] transition-colors duration-200 group-hover:bg-[#243B53] group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold tracking-wider text-[#627D98] uppercase">
                              {channel.label}
                            </span>
                            <span className="rounded-md bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-semibold text-[#64748B]">
                              {channel.badge}
                            </span>
                          </div>
                          <p className="mt-0.5 break-all text-sm font-semibold text-[#243B53] group-hover:text-[#356AE6] sm:break-normal">
                            {channel.title}
                          </p>
                          <p className="text-xs leading-snug text-[#64748B]">
                            {channel.subtitle}
                          </p>
                        </div>
                      </a>

                      <div className="flex shrink-0 items-center gap-2 pl-14 sm:pl-0">
                        {channel.copyValue && (
                          <button
                            type="button"
                            onClick={() => handleCopy(channel.id, channel.copyValue)}
                            aria-label={`Copy ${channel.label}`}
                            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#EAF2F8]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                                <span className="text-emerald-700">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[#627D98]" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}

                        {channel.actionLabel && (
                          <a
                            href={channel.href}
                            target={channel.external ? "_blank" : undefined}
                            rel={channel.external ? "noopener noreferrer" : undefined}
                            aria-label={`${channel.actionLabel} ${channel.label}`}
                            className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#D9E4F0] bg-[#EAF2F8]/80 px-3 text-xs font-semibold text-[#243B53] transition-colors hover:bg-[#243B53] hover:text-white"
                          >
                            <span>{channel.actionLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {copyError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-900"
                >
                  {copyError}
                </p>
              )}

              {/* Resume Quick Card (Preview + PDF Download) */}
              <div className="group surface-soft-blue rounded-2xl border border-[#D9E4F0] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#627D98] hover:shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D9E4F0] bg-white text-[#356AE6]">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold tracking-wider text-[#627D98] uppercase">
                          Resume / CV
                        </span>
                        <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#356AE6]">
                          PDF Ready
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-semibold text-[#243B53]">
                        Mohsinali Momin Resume
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 pl-14 sm:pl-0">
                    {onOpenResume && (
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#D9E4F0] bg-white px-2.5 text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#627D98]" />
                        <span>View</span>
                      </button>
                    )}
                    <a
                      href={pdfHref}
                      download="Mohsinali-Momin-Resume.pdf"
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#243B53] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#E5EAF0] bg-white p-6 shadow-xs sm:p-9"
            >
              {/* Quick Guided Inquiry Topic Selector */}
              <div className="mb-6 border-b border-[#E5EAF0] pb-5">
                <p className="mb-2.5 text-xs font-bold tracking-wide text-[#243B53] uppercase">
                  Quick Inquiry Topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((topic) => {
                    const selected = activeTopic === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleSelectTopic(topic)}
                        aria-pressed={selected}
                        className={`min-h-[34px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? "border-[#243B53] bg-[#243B53] text-white"
                            : "border-[#E5EAF0] bg-[#F8FAFC] text-[#64748B] hover:border-[#627D98] hover:text-[#243B53]"
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-bold tracking-wide text-[#243B53] uppercase"
                  >
                    {CONTACT_CONTENT.formLabels.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={inputClass("name")}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-bold tracking-wide text-[#243B53] uppercase"
                  >
                    {CONTACT_CONTENT.formLabels.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={inputClass("email")}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-bold tracking-wide text-[#243B53] uppercase"
                >
                  {CONTACT_CONTENT.formLabels.subject}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Choose a topic above or write your own subject"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className={inputClass("subject")}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold tracking-wide text-[#243B53] uppercase"
                  >
                    {CONTACT_CONTENT.formLabels.message}
                  </label>
                  <span
                    className={`text-[11px] font-medium ${
                      messageLen >= 10 ? "text-emerald-700" : "text-[#64748B]"
                    }`}
                  >
                    {messageLen}/5000 {messageLen >= 10 ? "· Ready" : "· Min 10 chars"}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={5000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about your project scope, timeline, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${inputClass("message")} resize-y`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status.type === "loading"}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl bg-[#243B53] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1a2c3e] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {status.type === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>{CONTACT_CONTENT.formLabels.sending}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>{CONTACT_CONTENT.formLabels.submit}</span>
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>

              {/* Status Feedback Region (Never Fake Success) */}
              <div role="status" aria-live="polite" className="mt-5">
                {status.type === "loading" && (
                  <div className="space-y-2.5 rounded-2xl border border-[#D9E4F0] bg-[#F8FAFC] p-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#627D98]">
                      <Loader2 className="h-4 w-4 animate-spin text-[#356AE6]" />
                      <span>Processing your message...</span>
                    </div>
                    <div className="skeleton-shimmer h-3 w-3/4 rounded-md" />
                    <div className="skeleton-shimmer h-3 w-1/2 rounded-md" />
                  </div>
                )}

                {status.type === "success" && (
                  <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <p>{status.text}</p>
                  </div>
                )}

                {status.type === "error" && (
                  <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <div>
                      <p>{status.text}</p>
                      {status.showEmailFallback && (
                        <a
                          href={buildMailtoHref()}
                          className="mt-3 inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#243B53] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Email App</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {status.type === "unconfigured" && (
                  <div className="rounded-2xl border border-[#D9E4F0] bg-[#EAF2F8]/70 p-4 text-sm text-[#243B53]">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#356AE6]" />
                      <div>
                        <p className="font-semibold">
                          Direct form delivery is not configured yet
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                          {status.text}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#243B53] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send via Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy("fallback-email", SOCIAL_LINKS.email)}
                            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#D9E4F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#243B53] hover:border-[#627D98]"
                          >
                            <Copy className="h-3.5 w-3.5 text-[#627D98]" />
                            <span>
                              {copiedId === "fallback-email"
                                ? "Copied Email"
                                : SOCIAL_LINKS.email}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
