---
featureAsBlog: true
title: rag-chunking-strategies-fixed-size-recursive-semantic
name: "RAG Chunking Strategies Explained: Fixed-Size, Recursive, Semantic"
episodeTitle: " Indexing Phase and Chunking Strategies"
episode: 3
seasonNumber: 4
publishedOn: 12-07-2026
updatedOn: 12-07-2026
thumbnail: /images/namaste-ai/banner-rag.png
author: Ashutosh Anand Tiwari
tags: "#RAG #AI #AINotes #LLM "
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
So, the Indexing Pipeline explains how we can transform thousands of documents into a type of knowledge that an AI application can search and work with.

The data can be anything: PDFs, documents, spreadsheets, images, Markdown files, HTML pages, and even audio and videos.

As a definition, you can say:

In a **Retrieval-Augmented Generation (RAG)** system, an **indexing pipeline** is the data-preparation workflow that loads raw documents, cleans and splits them into chunks, converts those chunks into vector embeddings, and stores them in a searchable index or vector database so an LLM can retrieve relevant context later.

Just understand, you need to convert documents into searchable units while preserving the source of the documents. Now, let's dig deeper into this pipeline.

### **Document Loader**

It's the first step in the indexing pipeline, where all files are fetched, parsing happens, and then extraction happens.

A **document loader** in a Retrieval-Augmented Generation (RAG) pipeline is **the ingestion component that reads raw data from files or external sources and converts it into standardized document objects (text plus metadata) that downstream steps like chunkers and vector databases can process.**

Just remember: **Fetching ⇒ Parsing ⇒ Extraction**

Each type of document is parsed differently, and different parsers are used here. Document loaders themselves are already available through third-party companies. Now, let's discuss how different file formats are handled.

**Text File**

There are multiple things to consider when text files are handled, like character encoding, broken line encoding, missing paragraph boundaries, variations in text structure, headings, and tabular data.

**HTML File**

The same way, HTML files have headings, ads, code, navigation, footer, links, etc. Everything needs to be handled properly. CSR and SSR content also needs to be handled.

**OCR (Optical Character Recognition)**

This is again a challenge. In **Retrieval-Augmented Generation (RAG)**, **OCR (Optical Character Recognition)** is the step that converts text locked inside images, scans, or non-selectable PDFs into machine-readable text before it is chunked, embedded, and searched. Without OCR, RAG systems cannot read or retrieve information from visual documents.

Check: https://www.sarvam.ai/

**Sarvam** (officially **Sarvam AI**) is a Bengaluru-based Indian artificial intelligence company building sovereign AI models, voice/document tools, and enterprise platforms tailored for Indian languages and workflows. Check their website and explore.

Parsing tables can also be tricky. There are rows and columns, and many things need to be considered. Then comes text cleaning and preprocessing, which removes noise and duplicates, removes corrupted data, and preserves the meaning and paragraph structure.

So next time, when an interviewer asks you how you parse data in RAG, answer properly. Use all the terminology that we are learning here. Don't answer in just one line and stop. Explain how multiple types of documents are parsed and handled, and take examples of multiple companies that do the same.

### **Chunking Strategies**

First, let's understand what a chunk is.

A **chunk** is an independently retrievable unit of content. Remember, chunks are given to the embedding model to convert them into vectors. Creating more focused retrieval units is the most important thing.

Depending on the type of data, it depends on how the chunking will happen. A single-page document can also be a single chunk.

The goal is to create chunks that are small enough to retrieve precisely and complete enough to understand correctly.

Now, let's discuss the strategies.

#### Fixed size chunking

 

![](/images/namaste-ai/fixed-size0chun.jpeg)

As the name suggests, each chunk will have a fixed size.

**Fixed-size chunking** splits text into uniform segments of a set length—measured by tokens, characters, or words—often with a small overlap between chunks to preserve context.

It can be based on words, characters, or tokens, but that unit will remain fixed across all chunks.

It's easy, fast, and simple, but this can lead to splitting sentences, and then sentences can lose their meaning.

**Advantages**

* Simple
* Predictable
* Easy to implement
* Easy to measure

**Disadvantages**

* Can split sentences.
* Can separate a rule from its exception.
* Can cut through a thought, table, or code block.
* Ignores document structure.

And it's not fixed what unit needs to be used, so this is not the greatest way of chunking.

#### **Page-Based Chunking**

**Page-based chunking** (also called **page-level chunking** or **chunking by page**) is **a document-splitting strategy for Retrieval-Augmented Generation (RAG) and AI search where each page of a document—such as a PDF—is kept as its own separate chunk**. Instead of cutting text by fixed character counts, token limits, or paragraphs, the page boundary itself acts as the split point.

If we talk about disadvantages, the same topic or information can be spread across different pages. So, it's not necessarily better than fixed-size chunking. It's good for PDFs and documents.

#### **Paragraph-Based Chunking**

 

![](/images/namaste-ai/para.png)

If every paragraph has its own meaning, then this strategy makes a lot of sense. But does this really happen? Like, does each paragraph have its own meaning? There are chances, but it's good and better than the last two strategies.

**Paragraph-based chunking** is **a text-splitting method that breaks a document into chunks using paragraph boundaries—such as blank lines, line breaks, or indentations—as natural dividing points.**

The disadvantage is that sometimes one topic is covered in multiple paragraphs, so unnecessarily, we are splitting it into multiple chunks.

#### **Recursive Chunking**

It tries larger boundaries first and falls back to smaller ones when necessary. So here, we need to decide the maximum chunk size and when it will stop.

Let's understand the conceptual strategy:

* It splits the sections.
* If a section is too large, it splits a paragraph.
* If a paragraph is too large, it splits at sentences.
* If necessary, it falls back to smaller units.

**Recursive chunking** in Retrieval-Augmented Generation (RAG) is **a smart way to break big documents into smaller pieces by trying natural breaks—like paragraphs first, then lines, sentences, words, and finally characters—only splitting further when a piece is still too big.**

The exact behaviour depends on the implementation.

A character-based recursive splitter does not automatically understand semantic sections or sentences. It follows its configured separators and length function.

Recursive chunking offers a useful balance between size limits and preserving natural boundaries.

#### **Semantic Chunking**

It attempts to split text when the topic or meaning changes.

Paragraphs 1–2: Refund eligibility

Paragraphs 4–6: Certificate requirements

Now, let's discuss the approach:

* Divide text into sentences or smaller groups.
* Embed those groups (we use embedding models here).
* Compare neighbouring representations. How will you group them? Two sections have vector embeddings, and their similarity is found using numbers. Based on that, group them!
* Identify large semantic changes.
* Enforce minimum and maximum sizes.

Some implementations use language models (LLMs) to identify boundaries.

**Semantic chunking** in **RAG (Retrieval-Augmented Generation)** is **a way of splitting text by meaning rather than cutting at a fixed word or character count**. Instead of slicing every 500 words and risking splitting a thought in half, it starts a new piece whenever the topic shifts.

The benefits are that it groups related ideas and can handle documents with weak formatting.

The drawbacks are that it needs additional computation, has more parameters, produces variable chunk sizes, and may miss or create unnecessary boundaries based on meaning and context.

#### **LLM-Based Chunking**

It uses an LLM to find the meaning of the content before chunking. It offers high accuracy, but it's slow and not feasible in real-world scenarios.

**LLM-based chunking** is **a way to split documents into smaller pieces for a RAG (Retrieval-Augmented Generation) system by letting an AI model read the text and decide where each piece should start and end**. Instead of chopping text blindly every 500 words or relying on fixed rules, the model looks for natural breaks so each chunk keeps a complete idea intact.

#### **Document Structure-Based Chunking**

It identifies specific characters and special patterns as chunk boundaries, like code brackets and all.

**Document structure-based chunking** (also called *structure-aware* or *layout-aware* chunking) is \*\*a way of breaking down large documents into smaller pieces for an AI by following the document's natural layout—such as headings, subheadings, paragraphs, lists, and tables—instead of cutting the text blindly after a set number of words.

#### **Sliding Window Chunking (Chunk Overlap)**

In **Retrieval-Augmented Generation (RAG)**, **sliding window chunking** (often tied to **chunk overlap**) is **a way of splitting long text into smaller pieces where each new chunk repeats a little bit of the end of the previous chunk**.

Imagine reading a long story through a small cardboard window: instead of jumping completely past what you just read, you slide the window forward so the last few words stay in view. That shared slice is the **chunk overlap**—usually around **10% to 25%** of a chunk's size.

For example:

* Chunk 1 ⇒ 1–800 words
* Chunk 2 ⇒ 500–1,200 words
* Chunk 3 ⇒ 1,000–1,700 words

It's good, but it leads to more storage issues and redundancy during retrieval.

### **Choosing the Right Chunk Size and Strategy**

There are no best or worst strategies. Based on the requirements, you can choose what you need. It's a design and requirement decision, and it can evolve with time. Each strategy has its pros and cons.

**NOTE:** In interviews, remember that semantic chunking uses an embedding model. And you know why? Because it compares the semantic meaning of two sections, and that's where embedding models are required.

Now, coming back to the right chunk size, there is no fixed rule. It completely depends on the application.

For example, quotes and poems may not have 1,000 words, so why would you use that chunk size, right? For FAQ documents, the question and answer will stay together. For policy documents, the rule, scope, and exception will stay together.

Likewise, for different use cases, you will chunk in different ways.

So, when people ask, "What is the best chunk size?", the answer should be what you have learned: there is no fixed size. It depends on the requirements and how you want to retrieve the information.

And remember, **a chunk should carry enough identity to stand alone.**

The best starting chunk size in RAG is usually around **512 tokens** (with about **10–20% overlap**), because it holds enough surrounding meaning without burying the answer in extra noise. But it depends on the requirements.

**Common Chunking Mistakes**

* Splitting every document identically, ignoring the differences between tables, prose, and code.
* Separating rules from exceptions ⇒ produces misleading evidence.
* Dropping headings.
* Creating tiny fragments that lose meaning.
* Creating huge chunks that reduce focus during retrieval.
* Excessive overlap, which returns redundant answers.
* Ignoring embedding limits, which causes rejection or truncation.
* Discarding source locations, which makes citations difficult.

For example, when we say, "This is available for 7 days," and if this is a chunk, it's totally the worst chunk. Ask why? Because this has no meaning on its own.

And the best chunk is the one that can stand alone and make some sense. This can be related to movie tickets, cricket tickets, or anything that is available for 7 days. So, this is not the right chunk.

Document ⇒ Course Refund Policy

Section: Recorded Course Eligibility

Now, how will the chunk look?

`Refund requests for recorded courses may be submitted within seven days of purchase.`

This makes complete sense on its own. Got it!

Okay then, that's all! I know you're getting bored with all this theory. We'll do something good very soon. Stay tuned! Bye-bye! 👋
