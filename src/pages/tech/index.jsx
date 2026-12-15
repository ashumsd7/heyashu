import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaVuejs,
  FaPython,
  FaRobot,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiGooglecloud,
  SiFastapi,
  SiFirebase,
  SiKubernetes,
  SiGooglegemini,
} from "react-icons/si";
import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiChatBubbleLeftRight,
  HiCodeBracket,
  HiCommandLine,
  HiCpuChip,
  HiOutlineAcademicCap,
  HiOutlineBolt,
  HiOutlineBookOpen,
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineDocumentArrowDown,
  HiOutlineFolderOpen,
  HiOutlinePencilSquare,
  HiRocketLaunch,
  HiSparkles,
} from "react-icons/hi2";
import Navbar from "@/components/base/Navbar";
import { PHONE_CALL_THIRTY_MIN } from "@/utils/constant";

const TECH_STACK = [
  {
    name: "HTML5",
    category: "Frontend",
    icon: FaHtml5,
    iconColor: "text-orange-600 dark:text-orange-400",
    iconBg: "bg-orange-50 dark:bg-orange-950/50",
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: FaCss3Alt,
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: SiJavascript,
    iconColor: "text-amber-500 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/50",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: SiTypescript,
    iconColor: "text-sky-600 dark:text-sky-400",
    iconBg: "bg-sky-50 dark:bg-sky-950/50",
  },
  {
    name: "React.js",
    category: "Frontend",
    icon: FaReact,
    iconColor: "text-cyan-500 dark:text-cyan-400",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/50",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    iconColor: "text-teal-500 dark:text-teal-400",
    iconBg: "bg-teal-50 dark:bg-teal-950/50",
  },
  {
    name: "Redux Toolkit",
    category: "Frontend",
    icon: SiRedux,
    iconColor: "text-violet-600 dark:text-violet-400",
    iconBg: "bg-violet-50 dark:bg-violet-950/50",
  },
  {
    name: "Vue.js",
    category: "Frontend",
    icon: FaVuejs,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/50",
  },
  {
    name: "Python",
    category: "Backend",
    icon: FaPython,
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/50",
  },
  {
    name: "FastAPI",
    category: "Backend",
    icon: SiFastapi,
    iconColor: "text-teal-600 dark:text-teal-400",
    iconBg: "bg-teal-50 dark:bg-teal-950/50",
  },
  {
    name: "GCP",
    category: "Cloud",
    icon: SiGooglecloud,
    iconColor: "text-blue-600 dark:text-sky-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
  },
  {
    name: "GKE",
    category: "Cloud",
    icon: SiKubernetes,
    iconColor: "text-blue-700 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
  },
  {
    name: "Firestore",
    category: "Cloud",
    icon: SiFirebase,
    iconColor: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/50",
  },
  {
    name: "Vertex AI",
    category: "AI",
    icon: HiCpuChip,
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/50",
  },
  {
    name: "Gemini",
    category: "AI",
    icon: SiGooglegemini,
    iconColor: "text-violet-600 dark:text-violet-400",
    iconBg: "bg-violet-50 dark:bg-violet-950/50",
  },
  {
    name: "ADK Agents",
    category: "AI",
    icon: FaRobot,
    iconColor: "text-sky-600 dark:text-sky-400",
    iconBg: "bg-sky-50 dark:bg-sky-950/50",
  },
  {
    name: "Agent Development",
    category: "AI",
    icon: HiCommandLine,
    iconColor: "text-blue-600 dark:text-sky-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
  },
  {
    name: "Conversational Agents",
    category: "AI",
    icon: HiChatBubbleLeftRight,
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/50",
  },
  {
    name: "AI Website Chatbots",
    category: "AI",
    icon: HiOutlineChatBubbleBottomCenterText,
    iconColor: "text-cyan-600 dark:text-cyan-400",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/50",
  },
  {
    name: "Customer Experience AI",
    category: "AI",
    icon: HiSparkles,
    iconColor: "text-violet-600 dark:text-violet-400",
    iconBg: "bg-violet-50 dark:bg-violet-950/50",
  },
];

const SERVICES = [
  {
    title: "Digital Garden",
    description:
      "Explore my curated collection of structured technical notes, learnings, and guides.",
    href: "/digital-garden",
    icon: HiOutlineBookOpen,
    cardBg:
      "bg-[#eef7fc] border-[#d6ecfa] hover:border-[#8dc6f0] dark:bg-[#0f1d2a] dark:border-sky-800/40 dark:hover:border-sky-500/60",
    iconBox:
      "bg-[#d7ecfb] text-[#0369a1] dark:bg-sky-900/60 dark:text-sky-300",
    external: false,
  },
  {
    title: "Developer Products",
    description:
      "Practical resources, conversational agent tools, and starter kits for builders.",
    href: "/product",
    icon: HiOutlineBolt,
    cardBg:
      "bg-[#f1f2fd] border-[#dfe1fa] hover:border-[#9fa5f2] dark:bg-[#14172b] dark:border-indigo-800/40 dark:hover:border-indigo-500/60",
    iconBox:
      "bg-[#e0e2fb] text-[#4338ca] dark:bg-indigo-900/60 dark:text-indigo-300",
    external: false,
  },
  {
    title: "Technical Writing",
    description:
      "In-depth articles and tutorials on JavaScript, AI engineering, and modern web dev.",
    href: "/blog",
    icon: HiOutlinePencilSquare,
    cardBg:
      "bg-[#eef9f5] border-[#d4efe5] hover:border-[#86d2b6] dark:bg-[#0f211c] dark:border-teal-800/40 dark:hover:border-teal-500/60",
    iconBox:
      "bg-[#d3f0e5] text-[#0f766e] dark:bg-teal-900/60 dark:text-teal-300",
    external: false,
  },
  {
    title: "1:1 Mentoring",
    description:
      "Personalized mock interviews, resume reviews, and engineering career guidance.",
    href: "https://topmate.io/aat/1148651",
    icon: HiOutlineAcademicCap,
    cardBg:
      "bg-[#f5f1fc] border-[#e6dcf9] hover:border-[#bc9ff0] dark:bg-[#1a1428] dark:border-violet-800/40 dark:hover:border-violet-500/60",
    iconBox:
      "bg-[#e8dbfa] text-[#6d28d9] dark:bg-violet-900/60 dark:text-violet-300",
    external: true,
  },
];

const HERO_METRICS = [
  {
    icon: HiCodeBracket,
    value: "6+ Years",
    label: "Engineering Craft",
  },
  {
    icon: HiCpuChip,
    value: "AI & ADK",
    label: "Vertex AI & Gemini",
  },
  {
    icon: HiRocketLaunch,
    value: "Cloud Native",
    label: "FastAPI, GCP & GKE",
  },
];

function TechPage() {
  return (
    <>
      <Head>
        <title>Ashutosh Anand Tiwari — AI Engineer</title>
        <meta
          name="description"
          content="Experienced AI Engineer building conversational AI agents, LLM workflows, FastAPI backends, GCP services, and modern web applications."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f0faf4] via-[#fafdfb] to-[#ebf7ef] text-slate-900 dark:from-[#08100c] dark:via-[#0b1510] dark:to-[#0d1c14] dark:text-slate-100">
        {/* Ambient dot grid & mint-emerald glow matching home layout */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.3] dark:opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(13, 110, 63, 0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-900/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-16 h-[480px] w-[480px] rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-800/15"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1220px] px-4 pb-24 pt-24 sm:px-6 sm:pt-28 lg:px-8">
          {/* Hero Section */}
          <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="order-2 space-y-5 text-center lg:order-1 lg:col-span-7 lg:text-left"
            >
              <div className="flex justify-center lg:justify-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-[#f6f6ee]/95 px-3.5 py-1.5 text-[13px] font-medium text-slate-700 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-950/60 dark:text-emerald-200">
                  <HiCommandLine className="h-4 w-4 text-[#0d6e3f] dark:text-emerald-400" />
                  <span>AI &amp; Software Engineering</span>
                </span>
              </div>

              <div className="space-y-2.5">
                <h1 className="font-fraunces text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-slate-900 dark:text-white">
                  I&apos;m Ashutosh,{" "}
                  <span className="text-[#0e7a46] dark:text-emerald-400">
                    AI Engineer
                  </span>
                </h1>
                <p className="text-[1.05rem] font-medium tracking-tight text-slate-600 dark:text-slate-300 sm:text-[1.15rem]">
                  AI Agents <span className="mx-1.5 text-slate-400">|</span>{" "}
                  LLM Systems <span className="mx-1.5 text-slate-400">|</span>{" "}
                  Web Architecture
                </p>
              </div>

              <p className="mx-auto max-w-[60ch] text-[0.98rem] leading-relaxed text-slate-600 dark:text-slate-300/90 lg:mx-0">
                With extensive experience across AI systems and web development,
                I specialize in building scalable applications and conversational
                AI agents from the ground up. I&apos;ve collaborated with
                multiple startups and currently work at Codemonk, focusing on
                impactful user experiences through clean, reliable engineering.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
                <Link
                  href="/tech/resume"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0d6e3f] px-6 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-[#095731] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  <HiOutlineDocumentArrowDown className="h-4 w-4" />
                  <span>View Resume</span>
                </Link>

                <Link
                  href="/tech/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0d6e3f]/35 bg-white/85 px-5 py-3 text-sm font-semibold text-[#0d6e3f] no-underline transition hover:bg-[#eaf6ef] dark:border-emerald-500/40 dark:bg-emerald-950/35 dark:text-emerald-300 dark:hover:bg-emerald-950/65"
                >
                  <HiOutlineFolderOpen className="h-4 w-4" />
                  <span>Projects</span>
                </Link>

                <a
                  href={PHONE_CALL_THIRTY_MIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-950/15 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 no-underline transition hover:border-[#0d6e3f]/40 hover:text-[#0d6e3f] dark:border-emerald-500/20 dark:bg-[#101c16] dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                >
                  <span>Hire Me</span>
                  <HiArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Metrics Row */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-3 sm:gap-8 lg:justify-start">
                {HERO_METRICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3 text-left">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e3f4ea] text-[#0d6e3f] ring-1 ring-emerald-700/10 dark:bg-emerald-950/80 dark:text-emerald-400 dark:ring-emerald-500/20">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[15px] font-bold leading-tight text-slate-900 dark:text-white">
                          {item.value}
                        </div>
                        <div className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Visual Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
              className="order-1 relative flex justify-center lg:order-2 lg:col-span-5"
            >
              <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[430px]">
                {/* Soft mint backdrop glow */}
                <div
                  className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-emerald-400/20 via-teal-300/15 to-emerald-200/25 blur-xl dark:from-emerald-500/20 dark:via-teal-500/15 dark:to-emerald-700/20"
                  aria-hidden="true"
                />

                {/* Windowed workbench frame */}
                <div className="relative overflow-hidden rounded-3xl border border-emerald-950/10 bg-white/90 p-2.5 shadow-[0_24px_55px_-16px_rgba(13,110,63,0.18)] backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#0f1c15]/90">
                  <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="font-ibm-mono text-[11px] text-slate-400 dark:text-slate-500">
                      ashutosh.ai — workbench
                    </span>
                  </div>

                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
                    <Image
                      src="/images/ashu_office.png"
                      alt="Ashutosh Anand Tiwari at work"
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 768px) 320px, 420px"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Floating tech badge */}
                <div className="pointer-events-none absolute -bottom-4 left-4 hidden rounded-xl border border-emerald-900/10 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-md dark:border-emerald-500/25 dark:bg-[#101c16]/95 sm:flex sm:items-center sm:gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e6f5ec] text-[#0d6e3f] dark:bg-emerald-950 dark:text-emerald-400">
                    <HiCpuChip className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <div className="text-[12px] font-bold text-slate-900 dark:text-white">
                      AI Engineer &amp; Builder
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Vertex AI · Python · React
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Technical Expertise */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
            className="mt-20 sm:mt-24"
          >
            <div className="mb-8 flex items-center justify-center gap-4">
              <div className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-emerald-900/20 dark:to-emerald-400/25 sm:block" />
              <div className="text-center">
                <h2 className="font-fraunces text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-tight text-slate-900 dark:text-white">
                  Technical{" "}
                  <span className="text-[#0e7a46] dark:text-emerald-400">
                    Expertise
                  </span>
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Languages, frameworks, cloud platforms, and AI agent tooling I build with
                </p>
              </div>
              <div className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-emerald-900/20 dark:to-emerald-400/25 sm:block" />
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
              {TECH_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-3.5 rounded-2xl border border-emerald-950/10 bg-white/85 p-4 shadow-[0_6px_22px_-12px_rgba(15,23,42,0.12)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d6e3f]/35 hover:shadow-[0_14px_28px_-12px_rgba(13,110,63,0.18)] dark:border-emerald-500/15 dark:bg-[#101c16]/85 dark:hover:border-emerald-400/40"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${tech.iconBg} ${tech.iconColor}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[0.94rem] font-semibold text-slate-900 dark:text-white">
                        {tech.name}
                      </div>
                      <div className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                        {tech.category}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* Resources & Services */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.16 }}
            className="mt-20 sm:mt-24"
          >
            <div className="mb-8 flex items-center justify-center gap-4">
              <div className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-emerald-900/20 dark:to-emerald-400/25 sm:block" />
              <h2 className="text-center font-fraunces text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-tight text-slate-900 dark:text-white">
                Resources &amp;{" "}
                <span className="text-[#0e7a46] dark:text-emerald-400">
                  Services
                </span>
              </h2>
              <div className="hidden h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-emerald-900/20 dark:to-emerald-400/25 sm:block" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                const CardTag = service.external ? "a" : Link;
                const linkProps = service.external
                  ? {
                      href: service.href,
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : { href: service.href };

                return (
                  <CardTag
                    key={service.title}
                    {...linkProps}
                    className={`group flex items-center gap-4 rounded-2xl border p-5 no-underline shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-12px_rgba(13,110,63,0.18)] ${service.cardBg}`}
                  >
                    <div
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${service.iconBox}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-[1.05rem] font-bold leading-snug text-slate-900 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[0.85rem] leading-relaxed text-slate-600 dark:text-slate-300">
                        {service.description}
                      </p>
                    </div>

                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-white/80 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#0d6e3f]/40 group-hover:text-[#0d6e3f] dark:border-white/10 dark:bg-white/10 dark:text-slate-300 dark:group-hover:border-emerald-400/50 dark:group-hover:text-emerald-300">
                      {service.external ? (
                        <HiArrowTopRightOnSquare className="h-3.5 w-3.5" />
                      ) : (
                        <HiArrowRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </CardTag>
                );
              })}
            </div>
          </motion.section>

          {/* Bottom Collaboration Banner */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
            className="mt-20 sm:mt-24"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0c5c34] via-[#0d6e3f] to-[#15803d] p-8 shadow-[0_24px_50px_-15px_rgba(13,110,63,0.38)] sm:p-12 dark:from-[#093d23] dark:via-[#0d6e3f] dark:to-[#0f766e]">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-emerald-300/20 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-teal-300/15 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 mx-auto max-w-2xl space-y-5 text-center">
                <h2 className="font-fraunces text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold tracking-tight text-white">
                  Ready to Build Something Amazing?
                </h2>
                <p className="text-[1rem] leading-relaxed text-emerald-50/90 sm:text-lg">
                  Let&apos;s collaborate to transform your ideas into scalable,
                  reliable AI systems and web experiences.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={PHONE_CALL_THIRTY_MIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[#0d6e3f] no-underline shadow-sm transition hover:bg-emerald-50"
                  >
                    <span>Get Started</span>
                    <HiArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/tech/projects"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white no-underline backdrop-blur-sm transition hover:bg-white/20"
                  >
                    <span>Explore Projects</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
}

TechPage.getLayout = function getTechLayout(page) {
  return (
    <>
      <Navbar />
      {page}
    </>
  );
};

export default TechPage;
