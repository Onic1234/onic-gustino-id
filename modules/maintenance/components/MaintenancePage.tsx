"use client";

import { motion } from "framer-motion";
import {
  BsGithub,
  BsInstagram,
  BsLinkedin,
  BsTiktok,
} from "react-icons/bs";
import {
  FiCheckCircle,
  FiClock,
  FiMail,
  FiRefreshCw,
  FiTool,
  FiZap,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Onic1234",
    icon: BsGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/onic-agustino-436b8b241/",
    icon: BsLinkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/onic.gustino/",
    icon: BsInstagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@tinooooiii?_r=1&_t=ZS-93f3Ul6E6ad",
    icon: BsTiktok,
  },
];

const UPGRADE_STEPS = [
  {
    title: "Pembaruan Desain & Tampilan UI",
    status: "Selesai",
    state: "done" as const,
  },
  {
    title: "Upgrade Performa, Keamanan & SEO",
    status: "Sedang Dikerjakan",
    state: "active" as const,
  },
  {
    title: "Integrasi Fitur & Konten Terbaru",
    status: "Segera Hadir",
    state: "upcoming" as const,
  },
];

const MaintenancePage = () => {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#09090b] px-4 py-10 text-neutral-100 selection:bg-[#fbe400] selection:text-neutral-950 sm:px-6">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, #000 40%, transparent 100%)",
        }}
      />

      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#fbe400]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-1/4 h-[320px] w-[420px] rounded-full bg-amber-500/10 blur-[120px]"
      />

      {/* Main Content Card */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/75 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-10">
          {/* Top highlight hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#fbe400]/70 to-transparent"
          />

          {/* Top bar: Status Badge + Version Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#fbe400]/30 bg-[#fbe400]/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#fbe400]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fbe400] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fbe400]" />
              </span>
              SEDANG DALAM PERBAIKAN
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-neutral-400">
              <FiZap className="h-3.5 w-3.5 text-[#fbe400]" />
              <span>v1.0 &rarr; v2.0 Upgrade</span>
            </div>
          </div>

          {/* Animated Emblem + Heading */}
          <div className="mt-8 flex flex-col items-center text-center">
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-[#fbe400]/45"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-white/10"
              />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#fbe400]/30 bg-gradient-to-br from-[#fbe400]/20 to-amber-500/5 text-[#fbe400] shadow-[0_0_30px_rgba(251,228,0,0.2)]">
                <FiTool className="h-6 w-6" />
              </div>
              <motion.span
                animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="absolute -right-1 top-1 text-[#fbe400]"
              >
                <HiOutlineSparkles className="h-4 w-4" />
              </motion.span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">
              www.onicgustino.my.id
            </p>

            <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Website Sedang Dalam{" "}
              <span className="bg-gradient-to-r from-[#fbe400] via-amber-200 to-[#fbe400] bg-clip-text text-transparent">
                Perbaikan &amp; Upgrade
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-neutral-400 sm:text-base">
              Kami sedang melakukan pembaruan sistem, peningkatan performa, dan
              penyegaran tampilan agar pengalaman kunjungan Anda jauh lebih
              cepat dan nyaman. Terima kasih atas kesabaran Anda — kami akan
              segera kembali online.
            </p>
          </div>

          {/* Upgrade Progress Section */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-black/35 p-5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-medium text-neutral-200">
                Progres Pembaruan Sistem
              </span>
              <span className="font-mono font-semibold text-[#fbe400]">
                75%
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "75%" }}
                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                className="relative h-full rounded-full bg-gradient-to-r from-amber-400 via-[#fbe400] to-yellow-200"
              >
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                />
              </motion.div>
            </div>

            <div className="mt-5 space-y-3">
              {UPGRADE_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    {step.state === "done" && (
                      <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    {step.state === "active" && (
                      <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                        <span className="absolute h-3 w-3 animate-ping rounded-full bg-[#fbe400]/60" />
                        <span className="relative h-2 w-2 rounded-full bg-[#fbe400]" />
                      </span>
                    )}
                    {step.state === "upcoming" && (
                      <FiClock className="h-4 w-4 shrink-0 text-neutral-500" />
                    )}
                    <span
                      className={
                        step.state === "upcoming"
                          ? "text-neutral-500"
                          : "text-neutral-200"
                      }
                    >
                      {step.title}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      step.state === "done"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : step.state === "active"
                          ? "bg-[#fbe400]/15 text-[#fbe400]"
                          : "bg-white/5 text-neutral-500"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:onicagustino304@gmail.com"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fbe400] px-5 py-3 text-sm font-semibold text-neutral-950 shadow-[0_0_25px_rgba(251,228,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 sm:w-auto"
            >
              <FiMail className="h-4 w-4" />
              Hubungi via Email
            </a>

            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-neutral-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] sm:w-auto"
            >
              <FiRefreshCw className="h-4 w-4" />
              Muat Ulang Halaman
            </button>
          </div>

          {/* Divider + Social Links */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-xs text-neutral-500">
                Tetap terhubung selama proses upgrade:
              </p>

              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#fbe400]/50 hover:bg-[#fbe400]/10 hover:text-[#fbe400]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-5 text-center text-xs text-neutral-500">
          &copy; Onic Agustino &middot; Sedang menyiapkan pengalaman web yang
          lebih baik
        </p>
      </motion.main>
    </div>
  );
};

export default MaintenancePage;
