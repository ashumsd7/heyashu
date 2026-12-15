import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaPlane,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  HiArrowRight,
  HiCodeBracket,
  HiOutlineBookOpen,
  HiOutlineCube,
  HiOutlineDocumentText,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePencilSquare,
  HiOutlineSquare3Stack3D,
  HiOutlineUser,
} from "react-icons/hi2";
import { PHONE_CALL_THIRTY_MIN } from "@/utils/constant";
import { SOCIAL_LINKS } from "@/data/social";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

const SOCIAL_ROW = [
  { key: "github", label: "GitHub", href: SOCIAL_LINKS.github, icon: FaGithub },
  {
    key: "twitter",
    label: "X (Twitter)",
    href: SOCIAL_LINKS.twitter,
    icon: FaXTwitter,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: SOCIAL_LINKS.linkedin,
    icon: FaLinkedin,
  },
  {
    key: "instagram",
    label: "Instagram",
    href: SOCIAL_LINKS.instagram,
    icon: FaInstagram,
  },
  {
    key: "youtube",
    label: "YouTube",
    href: SOCIAL_LINKS.youtube,
    icon: FaYoutube,
  },
  {
    key: "contact",
    label: "Book a 1:1 / Get in Touch",
    href: PHONE_CALL_THIRTY_MIN,
    icon: HiOutlineEnvelope,
  },
];

const HERO_STATS = [
  {
    icon: HiCodeBracket,
    value: "6+ Years",
    label: "Tech Experience",
  },
  {
    icon: HiOutlineDocumentText,
    value: "100+",
    label: "Articles & Notes",
  },
  {
    icon: HiOutlineMapPin,
    value: "10+",
    label: "Places Explored",
  },
];

const DIGITAL_WORLD_CARDS = [
  {
    href: "/tech",
    title: "Tech Journey",
    description: "Exploring software development and tech insights.",
    icon: HiCodeBracket,
    cardBg:
      "bg-[#eef8f2] border-[#d6efe0] hover:border-[#8cd3ac] dark:bg-[#102219] dark:border-emerald-800/40 dark:hover:border-emerald-500/60",
    iconBox:
      "bg-[#d4f0df] text-[#0d6e3f] dark:bg-emerald-900/70 dark:text-emerald-300",
  },
  {
    href: "/digital-garden",
    title: "Digital Garden",
    description:
      "My personal knowledge base and structured notes on various topics.",
    icon: HiOutlineBookOpen,
    cardBg:
      "bg-[#f3f0fc] border-[#e4ddfb] hover:border-[#b9a7f5] dark:bg-[#181529] dark:border-violet-800/40 dark:hover:border-violet-500/60",
    iconBox:
      "bg-[#e3dbfb] text-[#5e42d6] dark:bg-violet-900/60 dark:text-violet-300",
  },
  {
    href: "/journey",
    title: "Life Archive",
    description: "A living feed of books, films, travel, people, and moments.",
    icon: HiOutlineSquare3Stack3D,
    cardBg:
      "bg-[#fcf3eb] border-[#f6e2cf] hover:border-[#ebbc90] dark:bg-[#231912] dark:border-amber-800/40 dark:hover:border-amber-500/60",
    iconBox:
      "bg-[#fae3ce] text-[#c76419] dark:bg-amber-900/60 dark:text-amber-300",
  },
  {
    href: "/travel",
    title: "Travel Stories",
    description: "Adventures, experiences and travel photography.",
    icon: FaPlane,
    cardBg:
      "bg-[#edf6fc] border-[#d6ecfa] hover:border-[#93cbf0] dark:bg-[#101e29] dark:border-sky-800/40 dark:hover:border-sky-500/60",
    iconBox:
      "bg-[#d7ecfb] text-[#177cc2] dark:bg-sky-900/60 dark:text-sky-300",
  },
  {
    href: "/blog",
    title: "Blog",
    description: "Articles on technology, life experiences and learnings.",
    icon: HiOutlinePencilSquare,
    cardBg:
      "bg-[#fcf0f5] border-[#f6dce8] hover:border-[#eaacc7] dark:bg-[#24131c] dark:border-pink-800/40 dark:hover:border-pink-500/60",
    iconBox:
      "bg-[#f9dae7] text-[#c63374] dark:bg-pink-900/60 dark:text-pink-300",
  },
  {
    href: "/product",
    title: "Projects & Products",
    description:
      "1:1 sessions and structured playbooks for early-career engineers.",
    icon: HiOutlineCube,
    cardBg:
      "bg-[#eef9f1] border-[#d7f0de] hover:border-[#8fd6a5] dark:bg-[#112217] dark:border-green-800/40 dark:hover:border-green-500/60",
    iconBox:
      "bg-[#d7f2df] text-[#147a43] dark:bg-green-900/60 dark:text-green-300",
  },
];

function HeroLandscapeFooter() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[95px] w-full sm:h-[135px] md:h-[160px]"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="homeSunGlow" cx="50%" cy="100%" r="55%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#fed7aa" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fed7aa" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm horizon sun */}
        <circle cx="715" cy="148" r="76" fill="url(#homeSunGlow)" />
        <path
          d="M675 152a40 40 0 0 1 80 0"
          fill="#fef08a"
          fillOpacity="0.55"
        />

        {/* Far misty mountains */}
        <path
          d="M0 142L120 112L250 132L410 105L565 130L720 108L885 130L1045 96L1210 124L1350 98L1440 114V180H0V142Z"
          className="fill-[#cde5d7]/65 dark:fill-[#13261d]/80"
        />

        {/* Mid mountain ridge */}
        <path
          d="M0 156L165 128L330 148L510 126L690 148L890 122L1080 144L1265 112L1440 132V180H0V156Z"
          className="fill-[#9bcab1]/65 dark:fill-[#0f2018]/90"
        />

        {/* Foreground dark ridge */}
        <path
          d="M0 164L210 150L440 168L720 156L990 166L1210 142L1440 128V180H0V164Z"
          className="fill-[#25543c] dark:fill-[#09150f]"
        />

        {/* Left pine cluster */}
        <g className="fill-[#1c4732] dark:fill-[#07110c]">
          <path d="M52 86L34 148H70L52 86Z" />
          <path d="M52 104L28 164H76L52 104Z" />
          <path d="M90 102L74 156H106L90 102Z" />
          <path d="M90 118L69 170H111L90 118Z" />
          <path d="M126 116L113 162H139L126 116Z" />
          <path d="M18 110L3 164H33L18 110Z" />
        </g>

        {/* Right pine cluster + tiny hiker silhouette */}
        <g className="fill-[#1c4732] dark:fill-[#07110c]">
          <path d="M1082 114L1070 154H1094L1082 114Z" />
          <path d="M1082 126L1066 164H1098L1082 126Z" />
          <path d="M1110 124L1100 158H1120L1110 124Z" />
          <path d="M1236 116L1226 150H1246L1236 116Z" />
          <path d="M1262 124L1253 154H1271L1262 124Z" />
          <path d="M1414 96L1398 148H1430L1414 96Z" />
          <path d="M1384 114L1372 152H1396L1384 114Z" />
          {/* Explorer silhouette on right ridge */}
          <circle cx="1352" cy="96" r="4" />
          <path d="M1347 101C1347 100 1357 100 1357 101L1358 118L1354 134H1350L1351 119L1347 134H1343L1346 116L1345 103Z" />
          <rect x="1341" y="102" width="5" height="11" rx="2" />
          <path d="M1339 98L1343 134" stroke="currentColor" strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
}

function MainPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f0faf4] via-[#fafdfb] to-[#ebf7ef] text-slate-900 dark:from-[#08100c] dark:via-[#0b1510] dark:to-[#0d1c14] dark:text-slate-100">
      {/* Subtle radial mint washes */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-900/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-12 h-[480px] w-[480px] rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-800/15"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1220px] px-4 pb-28 pt-24 sm:px-6 sm:pb-36 sm:pt-28 lg:px-8">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Column */}
          <motion.div
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="order-2 space-y-5 text-center lg:order-1 lg:col-span-7 lg:text-left"
          >
            {/* Namaste greeting pill */}
            <div className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-[#f6f6ee]/95 px-3.5 py-1.5 text-[13px] font-medium text-slate-700 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-950/60 dark:text-emerald-200">
                <span aria-hidden="true">👋</span>
                <span>Namaste, I&apos;m</span>
              </span>
            </div>

            {/* Headline & Subtitle */}
            <div className="space-y-2.5">
              <h1 className="font-fraunces text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-slate-900 dark:text-white">
                Ashutosh{" "}
                <span className="text-[#0e7a46] dark:text-emerald-400">
                  Anand Tiwari
                </span>
              </h1>
              <p className="text-[1.05rem] font-medium tracking-tight text-slate-600 dark:text-slate-300 sm:text-[1.18rem]">
                Software Developer <span className="mx-1.5 text-slate-400">|</span>{" "}
                Technical Writer <span className="mx-1.5 text-slate-400">|</span>{" "}
                Explorer
              </p>
            </div>

            {/* Bio */}
            <p className="mx-auto max-w-[58ch] text-[0.98rem] leading-relaxed text-slate-600 dark:text-slate-300/90 lg:mx-0">
              Welcome to my digital space where I share my journey through code,
              AI, tech learnings, travel experiences, and life insights.
              Here you&apos;ll find tech blogs, structured notes, practical
              guides, and stories from my explorations.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-0.5 lg:justify-start">
              {SOCIAL_ROW.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-950/10 bg-white/80 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0d6e3f]/35 hover:text-[#0d6e3f] dark:border-emerald-500/15 dark:bg-[#101c16] dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
              <a
                href={PHONE_CALL_THIRTY_MIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0d6e3f] px-6 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-[#095731] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <span>Get in Touch</span>
                <HiArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/misc"
                className="inline-flex items-center gap-2 rounded-lg border border-[#0d6e3f]/35 bg-white/85 px-6 py-3 text-sm font-semibold text-[#0d6e3f] no-underline transition hover:bg-[#eaf6ef] dark:border-emerald-500/40 dark:bg-emerald-950/35 dark:text-emerald-300 dark:hover:bg-emerald-950/65"
              >
                <HiOutlineUser className="h-4 w-4" />
                <span>About Me</span>
              </Link>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-3 sm:gap-8 lg:justify-start">
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-3 text-left">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e3f4ea] text-[#0d6e3f] ring-1 ring-emerald-700/10 dark:bg-emerald-950/80 dark:text-emerald-400 dark:ring-emerald-500/20">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-[15px] font-bold leading-tight text-slate-900 dark:text-white">
                        {stat.value}
                      </div>
                      <div className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Hero Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
            className="order-1 relative flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[430px]">
              {/* Organic background mint blob SVG */}
              <svg
                viewBox="0 0 460 440"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none h-auto w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="blobGrad" x1="60" y1="60" x2="360" y2="400" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6ed49c" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#2b9d63" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#146c40" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                {/* Soft outer halo blob */}
                <path
                  d="M275 46C348 22 418 75 426 155C434 235 408 340 326 384C244 428 118 416 66 348C14 280 28 176 86 112C144 48 202 70 275 46Z"
                  className="fill-[#d8f3e4]/75 dark:fill-emerald-950/55"
                />
                {/* Main emerald organic shape */}
                <path
                  d="M236 88C304 82 368 128 380 202C392 276 348 362 270 382C192 402 98 370 72 298C46 226 86 158 142 122C176 100 198 91 236 88Z"
                  fill="url(#blobGrad)"
                />
                {/* Secondary soft bubble */}
                <circle
                  cx="316"
                  cy="74"
                  r="42"
                  className="fill-[#ccefd9]/65 dark:fill-emerald-900/40"
                />
              </svg>

              {/* Portrait framed neatly inside the organic blob */}
              <div className="absolute inset-x-0 top-[7%] mx-auto h-[82%] w-[72%] overflow-hidden rounded-[44%_56%_48%_52%/40%_44%_56%_60%] border-4 border-white/85 bg-[#f7faf8] shadow-[0_22px_50px_-15px_rgba(13,110,63,0.3)] dark:border-emerald-400/25 dark:bg-[#111f18]">
                <Image
                  src="/images/profile1.jpg"
                  alt="Ashutosh Anand Tiwari"
                  fill
                  priority
                  className="object-cover object-top scale-[1.06]"
                  sizes="(max-width: 768px) 280px, 340px"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#146c40]/30 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Handwritten callout: Code Write Travel Explore */}
              <div className="pointer-events-none absolute -right-1 top-6 hidden sm:block lg:-right-5">
                <div className="relative select-none text-left">
                  <div
                    className="-rotate-6 font-serif italic leading-tight text-slate-700 dark:text-emerald-200/90"
                    style={{
                      fontFamily:
                        "'Caveat', 'Segoe Script', 'Fraunces', cursive",
                      fontSize: "1.18rem",
                    }}
                  >
                    <div>Code</div>
                    <div className="pl-2">Write</div>
                    <div className="pl-1">Travel</div>
                    <div className="pl-3">
                      Explore <span className="text-[#0e7a46] dark:text-emerald-400">♡</span>
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 60 36"
                    className="mt-1 h-7 w-12 -translate-x-8 text-slate-500/80 dark:text-emerald-300/70"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M52 6C36 8 22 14 10 26M10 26L18 27M10 26L12 18"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Minimal hand-drawn mountain sketch accent on lower right */}
              <svg
                viewBox="0 0 180 65"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -bottom-2 -right-3 hidden w-36 text-[#3f8b65]/65 dark:text-emerald-400/35 sm:block"
                aria-hidden="true"
              >
                <path
                  d="M6 56L54 18L84 42L122 10L174 56"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M42 56L72 34L98 52M106 32L122 10L138 36"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
              </svg>
            </div>
          </motion.div>
        </section>

        {/* Explore My Digital World */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.14 }}
          className="mt-14 sm:mt-16"
        >
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="hidden h-px flex-1 max-w-[160px] bg-gradient-to-r from-transparent to-emerald-900/20 dark:to-emerald-400/25 sm:block" />
            <h2 className="text-center font-fraunces text-[clamp(1.6rem,3vw,2.25rem)] font-bold tracking-tight text-slate-900 dark:text-white">
              Explore My{" "}
              <span className="text-[#0e7a46] dark:text-emerald-400">
                Digital World
              </span>
            </h2>
            <div className="hidden h-px flex-1 max-w-[160px] bg-gradient-to-l from-transparent to-emerald-900/20 dark:to-emerald-400/25 sm:block" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIGITAL_WORLD_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={`group flex items-center gap-4 rounded-2xl border p-5 no-underline shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-12px_rgba(13,110,63,0.18)] ${card.cardBg}`}
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${card.iconBox}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[1.02rem] font-bold leading-snug text-slate-900 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[0.83rem] leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.description}
                    </p>
                  </div>

                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-white/80 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-[#0d6e3f]/40 group-hover:text-[#0d6e3f] dark:border-white/10 dark:bg-white/10 dark:text-slate-300 dark:group-hover:border-emerald-400/50 dark:group-hover:text-emerald-300">
                    <HiArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* Bottom Mountain & Forest Skyline */}
      <HeroLandscapeFooter />
    </div>
  );
}

export default MainPage;
