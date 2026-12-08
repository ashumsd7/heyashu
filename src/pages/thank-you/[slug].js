import React from "react";
import Head from "next/head";
import Link from "next/link";
import thankYouPages from "@/data/thankYouPages.json";
import { withBareLayout } from "@/layouts";

function ThankYouSlugPage({ item }) {
  return (
    <>
      <Head>
        <title>{`Thank You — ${item.name}`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="relative flex min-h-screen w-full items-center justify-center bg-white p-4 dark:bg-neutral-950">
        <Link
          href="/digital-garden"
          className="fixed left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-[#ddd5c8] bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#143825] no-underline shadow-sm backdrop-blur transition hover:border-[#143825] hover:bg-white dark:border-neutral-800 dark:bg-neutral-900/90 dark:text-[#22c55e] dark:hover:border-[#22c55e]"
        >
          <span className="h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
          <span>heyashu.in</span>
        </Link>
        <img
          src={item.image}
          alt={item.alt || item.name || "Thank you"}
          className="max-h-[90vh] max-w-full object-contain"
        />
      </main>
    </>
  );
}

ThankYouSlugPage.getLayout = withBareLayout;

export default ThankYouSlugPage;

export async function getStaticPaths() {
  return {
    paths: thankYouPages.map((entry) => ({
      params: { slug: entry.slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const item = thankYouPages.find((entry) => entry.slug === params?.slug);
  if (!item) {
    return { notFound: true };
  }
  return {
    props: { item },
  };
}
