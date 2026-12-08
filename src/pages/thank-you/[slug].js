import React from "react";
import Head from "next/head";
import thankYouPages from "@/data/thankYouPages.json";
import { withBareLayout } from "@/layouts";

function ThankYouSlugPage({ item }) {
  return (
    <>
      <Head>
        <title>{`Thank You — ${item.name}`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="flex min-h-screen w-full items-center justify-center bg-white p-4 dark:bg-neutral-950">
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
