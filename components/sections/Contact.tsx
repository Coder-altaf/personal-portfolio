"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageSquare,
  UserRound,
  BriefcaseBusiness,
  AlertCircle,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";

import { personal } from "@/data/personal";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";

// ==========================================
// FORM TYPES
// ==========================================

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactForm, string>>;

const initialForm: ContactForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

// ==========================================
// FORM FIELDS
// ==========================================

const formFields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    icon: UserRound,
    placeholder: "Enter your full name",
    autoComplete: "name",
    maxLength: 100,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    icon: Mail,
    placeholder: "you@example.com",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    icon: BriefcaseBusiness,
    placeholder: "Job opportunity / Project inquiry",
    autoComplete: "off",
    maxLength: 150,
  },
] as const;

// ==========================================
// CONTACT COMPONENT
// ==========================================

export default function Contact() {
  const reducedMotion = useReducedMotion();

  const [formData, setFormData] = useState<ContactForm>(initialForm);

  const [errors, setErrors] = useState<FormErrors>({});

  const [status, setStatus] = useState("");

  const [statusType, setStatusType] = useState<"success" | "error">("success");

  // ==========================================
  // WHATSAPP CONFIGURATION
  // ==========================================

  const whatsappNumber = personal.whatsapp.trim();

  const isWhatsAppConfigured = /^[1-9]\d{7,14}$/.test(whatsappNumber);

  const isPhoneConfigured = /^\+?[1-9]\d{7,14}$/.test(personal.phone.trim());

  const whatsappUrl = isWhatsAppConfigured
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello ${personal.name}, I visited your portfolio and would like to connect with you.`,
      )}`
    : "";

  // ==========================================
  // CONTACT INFORMATION
  // ==========================================

  const contactItems = [
    {
      label: "Phone Number",
      value: personal.phone,
      icon: Phone,
      href: `tel:${personal.phone}`,
      color: "#22d3ee",
      visible: isPhoneConfigured,
      external: false,
    },
    {
      label: "WhatsApp Number",
      value: `+${whatsappNumber}`,
      icon: FaWhatsapp,
      href: whatsappUrl,
      color: "#25D366",
      visible: isWhatsAppConfigured,
      external: true,
    },
    {
      label: "Email Address",
      value: personal.email,
      icon: Mail,
      href: `mailto:${personal.email}`,
      color: "#8b5cf6",
      visible: Boolean(personal.email),
      external: false,
    },
    {
      label: "Location",
      value: personal.location,
      icon: MapPin,
      href: "",
      color: "#60a5fa",
      visible: Boolean(personal.location),
      external: false,
    },
  ].filter((item) => item.visible);

  // ==========================================
  // SOCIAL MEDIA LINKS
  // ==========================================

  const socialLinks = [
    {
      name: "GitHub",
      icon: FaGithub,
      href: personal.socials.github,
      color: "#ffffff",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      href: personal.socials.linkedin,
      color: "#0a66c2",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: personal.socials.instagram,
      color: "#e1306c",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: personal.socials.twitter,
      color: "#1da1f2",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      href: whatsappUrl,
      color: "#25D366",
    },
  ].filter((social) => Boolean(social.href));

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    setStatus("");
  };

  // ==========================================
  // FORM VALIDATION
  // ==========================================

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter your full name.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    if (formData.message.trim().length > 1000) {
      newErrors.message = "Message cannot exceed 1000 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ==========================================
  // SEND WHATSAPP MESSAGE
  // ==========================================

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setStatus("");

    if (!validateForm()) return;

    if (!isWhatsAppConfigured) {
      setStatusType("error");

      setStatus("WhatsApp number has not been configured correctly.");

      return;
    }

    try {
      sendWhatsAppMessage({
        name: formData.name.trim(),
        email: formData.email.trim() || "Not provided",
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      setStatusType("success");

      setStatus("WhatsApp requested. Please press Send in WhatsApp.");
    } catch (error) {
      setStatusType("error");

      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to open WhatsApp. Please try again.",
      );
    }
  };

  // ==========================================
  // INPUT STYLES
  // ==========================================

  const inputClass =
    "block w-full min-w-0 max-w-full " +
    "min-h-12 rounded-xl border border-white/10 " +
    "bg-white/5 px-3 py-3 sm:px-4 " +
    "text-base text-white outline-none " +
    "transition-colors duration-300 " +
    "placeholder:text-slate-600 " +
    "focus:border-violet-500 " +
    "focus:ring-2 focus:ring-violet-500/15";

  return (
    <section
      id="contact"
      className="section-padding relative isolate w-full min-w-0 overflow-hidden border-t border-white/5"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-56 w-56 rounded-full bg-violet-600/15 blur-[100px] sm:h-96 sm:w-96"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96"
      />

      <div className="section-container w-full min-w-0">
        <SectionHeading
          number="07"
          subtitle="Get In Touch"
          title="Let's Work"
          highlight="Together"
          description="Have a project in mind or want to discuss an opportunity? I'd love to hear from you."
        />

        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 xl:gap-16">
          {/* ==========================================
              LEFT SIDE
          ========================================== */}

          <Reveal direction="up" once={false} className="w-full min-w-0">
            <div className="w-full min-w-0 space-y-5 sm:space-y-7">
              {/* INTRODUCTION */}

              <div className="text-center lg:text-left">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 sm:h-16 sm:w-16 lg:mx-0">
                  <MessageSquare className="h-6 w-6 text-violet-400 sm:h-8 sm:w-8" />
                </div>

                <h3 className="text-[clamp(1.5rem,4vw,2.25rem)] leading-tight font-bold text-white">
                  Let&apos;s Connect
                  <span className="text-violet-400">.</span>
                </h3>

                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400 sm:mt-5 sm:text-base sm:leading-8 lg:mx-0">
                  I&apos;m passionate about building modern digital experiences
                  and solving real-world problems. Feel free to reach out for
                  job opportunities, freelance projects, collaborations or just
                  a friendly conversation.
                </p>
              </div>

              {/* AVAILABILITY */}

              {personal.availableForWork && (
                <div className="flex justify-center lg:justify-start">
                  <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />

                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>

                    <span className="text-xs font-medium text-emerald-400 sm:text-sm">
                      Available for Opportunities
                    </span>
                  </div>
                </div>
              )}

              {/* CONTACT CARDS */}

              <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:gap-4">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  const content = (
                    <>
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12"
                        style={{
                          color: item.color,
                          backgroundColor: `${item.color}15`,
                          borderColor: `${item.color}25`,
                        }}
                      >
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-xs text-slate-500">
                          {item.label}
                        </p>

                        <p className="wrap-anywhere text-sm font-medium text-white sm:text-base">
                          {item.value}
                        </p>
                      </div>

                      {item.href && (
                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-slate-500 transition-colors group-hover:text-violet-400"
                        />
                      )}
                    </>
                  );

                  const cardClass =
                    "glass-card group flex w-full min-w-0 " +
                    "items-center gap-3 p-4 sm:gap-4 sm:p-5 " +
                    "transition-colors hover:border-violet-500/40";

                  return (
                    <Reveal
                      key={item.label}
                      direction="up"
                      delay={index * 0.08}
                      once={false}
                      className="w-full min-w-0"
                    >
                      {item.href ? (
                        <motion.a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={
                            item.external ? "noopener noreferrer" : undefined
                          }
                          whileHover={reducedMotion ? undefined : { y: -3 }}
                          className={cardClass}
                        >
                          {content}
                        </motion.a>
                      ) : (
                        <motion.div
                          whileHover={reducedMotion ? undefined : { y: -3 }}
                          className={cardClass}
                        >
                          {content}
                        </motion.div>
                      )}
                    </Reveal>
                  );
                })}
              </div>

              {/* DIRECT WHATSAPP BUTTON */}

              {isWhatsAppConfigured && (
                <Reveal direction="up" once={false}>
                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20"
                  >
                    <FaWhatsapp size={24} className="shrink-0" />
                    Chat on WhatsApp
                    <ArrowUpRight size={18} className="shrink-0" />
                  </motion.a>
                </Reveal>
              )}

              {/* SOCIAL MEDIA */}

              {socialLinks.length > 0 && (
                <Reveal direction="up" once={false}>
                  <div className="text-center lg:text-left">
                    <h4 className="mb-4 text-base font-semibold text-white">
                      Follow Me
                    </h4>

                    <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                      {socialLinks.map((social) => {
                        const Icon = social.icon;

                        return (
                          <motion.a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            title={social.name}
                            whileHover={
                              reducedMotion
                                ? undefined
                                : {
                                    y: -5,
                                    scale: 1.08,
                                  }
                            }
                            whileTap={
                              reducedMotion ? undefined : { scale: 0.95 }
                            }
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-violet-500/50 hover:bg-violet-500/10 sm:h-12 sm:w-12"
                            style={{
                              color: social.color,
                            }}
                          >
                            <Icon size={21} />
                          </motion.a>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </Reveal>

          {/* ==========================================
              RIGHT SIDE — CONTACT FORM
          ========================================== */}

          <Reveal
            direction="up"
            delay={0.15}
            once={false}
            className="w-full min-w-0"
          >
            <div className="glass-card relative w-full min-w-0 overflow-hidden p-4 sm:p-6 md:p-8 lg:p-6 xl:p-10">
              {/* FORM BACKGROUND */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-violet-500/10 blur-[80px]"
              />

              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet-500 to-transparent" />

              {/* FORM HEADING */}

              <div className="relative mb-5 sm:mb-8">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 sm:h-12 sm:w-12">
                    <FaWhatsapp size={24} className="text-emerald-400" />
                  </div>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Send a Message
                  </h3>
                </div>

                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                  Fill out the form below to contact me directly via WhatsApp.
                </p>
              </div>

              {/* FORM */}

              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
              >
                {formFields.map((field) => {
                  const Icon = field.icon;
                  const error = errors[field.name];

                  return (
                    <div
                      key={field.name}
                      className={`min-w-0 ${
                        field.name === "subject" ? "sm:col-span-2" : ""
                      }`}
                    >
                      <label
                        htmlFor={`contact-${field.name}`}
                        className="mb-2 flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300"
                      >
                        <Icon size={16} className="shrink-0 text-violet-400" />

                        {field.label}

                        {field.name === "email" ? (
                          <span className="text-xs text-slate-500">
                            (Optional)
                          </span>
                        ) : (
                          <span className="text-red-400">*</span>
                        )}
                      </label>

                      <input
                        id={`contact-${field.name}`}
                        type={field.type}
                        name={field.name}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={handleChange}
                        maxLength={field.maxLength}
                        required={field.name !== "email"}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                          error ? `error-${field.name}` : undefined
                        }
                        className={`${inputClass} ${
                          error ? "border-red-500/60" : ""
                        }`}
                      />

                      {error && (
                        <p
                          id={`error-${field.name}`}
                          className="mt-2 text-xs text-red-400"
                        >
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}

                {/* MESSAGE FIELD */}

                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
                  >
                    <MessageSquare size={16} className="text-violet-400" />
                    Your Message
                    <span className="text-red-400">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={1000}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message
                        ? "error-message message-count"
                        : "message-count"
                    }
                    className={`${inputClass} min-h-[130px] resize-y sm:min-h-[160px] ${
                      errors.message ? "border-red-500/60" : ""
                    }`}
                  />

                  <div className="mt-2 flex flex-wrap justify-between gap-2">
                    <p
                      id="error-message"
                      className="min-w-0 flex-1 text-xs text-red-400"
                    >
                      {errors.message}
                    </p>

                    <span id="message-count" className="text-xs text-slate-500">
                      {formData.message.length}/1000
                    </span>
                  </div>
                </div>

                {/* SUBMIT BUTTON */}

                <div className="w-full min-w-0 sm:col-span-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    icon={<FaWhatsapp size={22} className="shrink-0" />}
                    iconPosition="left"
                    className="min-h-12 rounded-xl"
                  >
                    <span className="flex items-center justify-center gap-2">
                      Send via WhatsApp
                      <ArrowUpRight size={17} className="shrink-0" />
                    </span>
                  </Button>
                </div>

                {/* FORM STATUS */}

                {status && (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role={statusType === "error" ? "alert" : "status"}
                    className={`flex min-w-0 items-start gap-3 rounded-xl border p-3 sm:col-span-2 sm:p-4 ${
                      statusType === "error"
                        ? "border-red-500/20 bg-red-500/10 text-red-300"
                        : "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                    }`}
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />

                    <p className="min-w-0 wrap-anywhere text-xs leading-relaxed sm:text-sm">
                      {status}
                    </p>
                  </motion.div>
                )}

                <p className="text-center text-xs leading-relaxed text-slate-500 sm:col-span-2">
                  Your message will open in WhatsApp. Press Send to deliver it.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
