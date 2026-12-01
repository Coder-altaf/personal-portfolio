"use client";

import { useState } from "react";
import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import {
  Award,
  CalendarDays,
  Building2,
  ArrowUpRight,
  BadgeCheck,
  GraduationCap,
  Sparkles,
  Eye,
  X,
} from "lucide-react";

import { certifications, type Certification } from "@/data/certifications";

import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

// ==========================================
// CERTIFICATE CARD
// ==========================================

function CertificateCard({
  certificate,
  onPreview,
}: {
  certificate: Certification;
  onPreview: (certificate: Certification) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      whileHover={reducedMotion ? undefined : { y: -5 }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 22,
      }}
      className="glass-card group flex h-full w-full min-w-0 flex-col overflow-hidden transition-colors hover:border-violet-500/40"
    >
      {/* Certificate Image */}

      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#11111e]">
        {!imageError && certificate.image ? (
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            onError={() => setImageError(true)}
            className="object-contain p-3 transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: `${certificate.color}15`,
                color: certificate.color,
              }}
            >
              <Award size={44} />
            </div>

            <span className="text-xs text-slate-500">Certificate Preview</span>
          </div>
        )}

        {/* Certificate Type */}

        <div className="absolute top-3 left-3 max-w-[calc(100%-24px)] rounded-full border border-white/10 bg-black/70 px-3 py-1.5 text-[10px] font-medium text-violet-300 backdrop-blur-md sm:text-xs">
          {certificate.type}
        </div>

        {/* Preview Button */}

        {!imageError && certificate.image && (
          <button
            type="button"
            onClick={() => onPreview(certificate)}
            aria-label={`Preview ${certificate.title}`}
            className="absolute right-3 bottom-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-violet-600"
          >
            <Eye size={20} />
          </button>
        )}
      </div>

      {/* Certificate Information */}

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 lg:p-6">
        <div className="mb-3 flex min-w-0 items-start gap-2">
          <BadgeCheck size={21} className="mt-0.5 shrink-0 text-violet-400" />

          <h3 className="min-w-0 wrap-break-word text-lg leading-snug font-bold text-white sm:text-xl">
            {certificate.title}
          </h3>
        </div>

        {/* Issuing Organization */}

        <div className="flex min-w-0 items-start gap-2 text-sm text-violet-400">
          <Building2 size={17} className="mt-0.5 shrink-0" />

          <span className="min-w-0 wrap-break-word">{certificate.issuer}</span>
        </div>

        {/* Issue Date */}

        {certificate.date && (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            <CalendarDays size={16} className="shrink-0 text-cyan-400" />

            {certificate.date}
          </div>
        )}

        {/* Description */}

        <p className="mt-4 wrap-break-word text-sm leading-relaxed text-slate-400">
          {certificate.description}
        </p>

        {/* Skills */}

        {certificate.skills.length > 0 && (
          <div className="mt-5 flex min-w-0 flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="max-w-full wrap-anywhere rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-1.5 text-[11px] font-medium text-violet-300 sm:text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Credential ID */}

        {certificate.credentialId && (
          <p className="mt-4 wrap-anywhere text-xs leading-relaxed text-slate-500">
            Credential ID: {certificate.credentialId}
          </p>
        )}

        {/* Certificate Actions */}

        <div className="mt-auto pt-5">
          <div className="grid gap-2 border-t border-white/10 pt-4">
            {!imageError && certificate.image && (
              <motion.button
                type="button"
                onClick={() => onPreview(certificate)}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-sm font-medium text-violet-300 transition-colors hover:bg-violet-600 hover:text-white"
              >
                <Eye size={17} />
                View Certificate
              </motion.button>
            )}

            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:text-violet-400"
              >
                Verify Credential
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN CERTIFICATIONS SECTION
// ==========================================

export default function Certifications() {
  const reducedMotion = useReducedMotion();

  const [selectedCertificate, setSelectedCertificate] =
    useState<Certification | null>(null);

  return (
    <section
      id="certifications"
      className="section-padding relative isolate w-full min-w-0 overflow-hidden border-t border-white/5"
    >
      {/* Background Effects */}

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-56 w-56 rounded-full bg-violet-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-20 -z-10 h-56 w-56 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]"
      />

      <div className="section-container w-full min-w-0">
        {/* Section Heading */}

        <SectionHeading
          number="06"
          subtitle="Achievements & Learning"
          title="My"
          highlight="Certifications"
          description="Professional certifications, job simulations and learning achievements that reflect my commitment to continuous growth."
        />

        {/* Certificate Count */}

        <Reveal direction="up" once={false}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-7">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Award size={18} className="text-violet-400" />
              <span className="font-semibold text-violet-400">
                {certifications.length}
              </span>
              Learning Achievements
            </div>

            <span className="hidden text-xs text-slate-500 sm:block">
              Always learning, always growing
            </span>
          </div>
        </Reveal>

        {/* Certificate Grid */}

        <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {certifications.map((certificate, index) => (
            <Reveal
              key={certificate.id}
              direction="up"
              delay={(index % 3) * 0.1}
              once={false}
              className="h-full w-full min-w-0"
            >
              <CertificateCard
                certificate={certificate}
                onPreview={setSelectedCertificate}
              />
            </Reveal>
          ))}
        </div>

        {/* Empty State */}

        {certifications.length === 0 && (
          <div className="glass-card p-8 text-center">
            <Award size={40} className="mx-auto mb-4 text-violet-400" />

            <h3 className="text-lg font-semibold text-white">
              Certifications Coming Soon
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              New learning achievements will be added here.
            </p>
          </div>
        )}

        {/* Continuous Learning Card */}

        <Reveal direction="up" delay={0.15} once={false}>
          <div className="glass-card relative mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 overflow-hidden border-violet-500/20 p-4 text-center sm:mt-12 sm:flex-row sm:gap-5 sm:p-6 sm:text-left lg:mt-16 lg:p-8">
            <motion.div
              initial={{ y: 0 }}
              whileInView={reducedMotion ? { y: 0 } : { y: [0, -5, 0] }}
              viewport={{ once: false }}
              transition={{
                duration: reducedMotion ? 0 : 3,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 sm:h-16 sm:w-16"
            >
              <GraduationCap size={30} className="text-violet-400" />
            </motion.div>

            <div className="min-w-0 flex-1">
              <h3 className="flex flex-wrap items-center justify-center gap-2 text-base font-semibold text-white sm:justify-start sm:text-xl">
                Never Stop Learning
                <Sparkles size={18} className="shrink-0 text-violet-400" />
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                I continuously explore new technologies, improve my technical
                skills and pursue learning opportunities in software development
                and artificial intelligence.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Certificate Preview */}

      {selectedCertificate && (
        <CertificatePreview
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </section>
  );
}

// ==========================================
// CERTIFICATE PREVIEW MODAL
// ==========================================

function CertificatePreview({
  certificate,
  onClose,
}: {
  certificate: Certification;
  onClose: () => void;
}) {
  return (
    <dialog
      ref={(element) => {
        if (element && !element.open) {
          element.showModal();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      aria-labelledby="certificate-preview-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-violet-500/30 bg-[#11111e] p-0 text-white shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {/* Modal Header */}

      <div className="sticky top-0 z-10 flex min-w-0 items-center justify-between gap-3 border-b border-white/10 bg-[#11111e] p-4 sm:p-5">
        <h3
          id="certificate-preview-title"
          className="min-w-0 wrap-break-word text-base font-semibold sm:text-lg"
        >
          {certificate.title}
        </h3>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          autoFocus
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white/5 text-slate-300 transition-colors hover:bg-rose-500/20 hover:text-rose-400"
        >
          <X size={22} />
        </button>
      </div>

      {/* Full Certificate Image */}

      <div className="p-3 sm:p-5">
        <div className="relative h-[55dvh] w-full">
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            sizes="(max-width: 768px) 95vw, 900px"
            className="object-contain"
          />
        </div>
      </div>

      {/* Modal Footer */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:p-5">
        <p className="text-sm text-slate-400">Issued by {certificate.issuer}</p>

        {certificate.credentialUrl && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-medium text-white"
          >
            Verify Credential
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </dialog>
  );
}
