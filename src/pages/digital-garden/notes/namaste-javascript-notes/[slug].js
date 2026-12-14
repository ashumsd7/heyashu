import React, { useMemo } from "react";
import NotesMainPage from "@/components/base/NotesMainPage";
import { metaTagsForNamasteJS } from "@/data/note/namaste-javascript-notes/meta-tags";
import rehypeHighlight from "rehype-highlight";
import {
  CONTENT_LIST_TITLE,
  PAGE_TITLE,
  STORAGE_KEY,
  SEASON_ACCORDIONS,
} from "@/data/note/namaste-javascript-notes/constant";
import matter from "gray-matter";
import fs from "fs";
import path from "path";
import { serialize } from "next-mdx-remote/serialize";
import AIQuestionWrapper from "@/components/garden/AIQuestionWrapper";
import { buildSeasonSidebarSections } from "@/data/note/sidebarList";
import {
  loadNotesMetaFromDir,
  loadNotesStaticPaths,
} from "@/data/note/loadNotesMeta";
import { resolveLocalImageSrc } from "@/utils/publicImage";

const NotesDetailPage = ({ notes, currentPageMDX, currentPageFrontMatter }) => {
  const seasonSections = useMemo(
    () => buildSeasonSidebarSections(notes, SEASON_ACCORDIONS),
    [notes]
  );

  return (
    <>
      <NotesMainPage
        shareImageEmbed={metaTagsForNamasteJS.ogImage}
        metaInfo={metaTagsForNamasteJS}
        pageTitle={PAGE_TITLE}
        contentList={[]}
        seasonSections={seasonSections}
        contentListLength={notes?.length}
        contentListTitle={CONTENT_LIST_TITLE}
        storageKey={STORAGE_KEY}
        msxSource={currentPageMDX}
        subDomain="namaste-javascript-notes"
        eachCardPrefix="Episode-"
        currentPageFrontMatter={currentPageFrontMatter}
      />
      <AIQuestionWrapper />
    </>
  );
};

export default NotesDetailPage;

export async function getStaticPaths() {
  return loadNotesStaticPaths("namaste-javascript-notes");
}

export async function getStaticProps({ params }) {
  const directory = path.join(
    process.cwd(),
    "src/content/namaste-javascript-notes"
  );
  const filePath = path.join(
    process.cwd(),
    "src",
    "content",
    "namaste-javascript-notes",
    `${params.slug}.md`
  );
  const fileContents = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContents);
  if (data.thumbnail) {
    data.thumbnail = resolveLocalImageSrc(data.thumbnail, {
      collection: "namaste-javascript-notes",
    });
  }
  if (data.profilePic) {
    data.profilePic = resolveLocalImageSrc(data.profilePic, {
      collection: "namaste-javascript-notes",
    });
  }
  const mdxSource = await serialize(content, {
    mdxOptions: { rehypePlugins: [rehypeHighlight] },
  });
  const notes = loadNotesMetaFromDir(directory);

  return {
    props: {
      notes,
      currentPageFrontMatter: data,
      currentPageMDX: mdxSource,
    },
  };
}
