---
featureAsBlog: true
title: bm25-hybrid-search-rag-sparse-vs-dense-retrieval
name: BM25 and Hybrid Search in RAG Explained | Sparse vs. Dense Retrieval
episodeTitle: Hybrid Search RAG - Keyword Based BM25 Ranking Algorithm
episode: 10
seasonNumber: 4
publishedOn: 12-11-2026
updatedOn: 12-11-2026
thumbnail: /images/namaste-ai/thume-10.png
author: Ashutosh Anand Tiwari
tags: "#RAG "
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
So, here we will talk about **Sparse Search**, which belongs to keyword search. There will be multiple subtopics, and we will be focusing on them one by one. Let's start with **Lexical Search**.

**Lexical Search**

Lexical search retrieves information using words or tokens present in the query and indexed content. For example, if the query is `ERR_PAYMENT_402`, it will search for the exact word.

**Lexical search in RAG** is **finding documents for an AI answer by matching exact words or keywords from your question, rather than guessing what you mean**. Instead of turning text into meaning-based vectors (like semantic search does), it looks up the actual words—or close word forms like plurals—in a fast word index (often using scoring methods like BM25) and hands those matches to the AI model to write an answer.

But keyword search is more than just checking whether a string exists.

A typical pipeline includes:

* Analysing the text
* Looking up the matching terms
* Collecting candidate documents
* Scoring and ranking them

Lexical search means finding words and identifying where they appear. For example, searching for a term across 10,000 pages is called lexical search.

But keyword search is more than that. It is not limited to finding just one word. It analyses the query and identifies the important keywords or tokens in it. Then, it finds the best matches across those 10,000 pages. Using a ranking function, we rank the retrieved matching documents.

And this is where **BM25** comes in.

#### **BM25**

In **RAG**, **BM25** (short for *Best Matching 25*) is **a classic keyword-matching search algorithm that scores how well a text chunk matches the exact words in a user's question**.

Instead of guessing meaning through AI embeddings, it counts and weighs literal words so your RAG system can find exact names, codes, IDs, and specific terms quickly.

#### **Text Analysis and Tokenization**

Okay, when a query comes in, it doesn't go directly for search. First, it gets analysed, and tokenization happens. The text is broken down in such a way that it can be searched easily.

Suppose the query is: **"Refund requests are accepted."**

It gets broken into words like:

`['refund', 'request', 'are', 'accepted']`

Depending on the configuration, an analyzer might also perform:

* Lowercasing
* Stemming
* Stopword removal
* Accent normalization
* Synonym expansion

These operations affect what can match. We must be careful not to reduce distinct terms to indistinguishable representations when those distinctions matter. For example, `C++` should be broken into `['C', '+', '+']`. Remember that. We need to handle such cases manually.

Once tokenization is done, we move to **Inverted Indexing**.

#### **Inverted Indexes**

An inverted index maps terms to the documents containing them.

An **inverted index** in RAG is **a fast lookup list that maps each word to the exact documents or chunks where that word appears**. Instead of reading every chunk from start to finish to find a keyword, the system jumps straight to the matching locations.

**Suppose:**

* D1: Recorded course refund
* D2: Recorded course access
* D3: Course refund policy

For each word, the index stores the documents in which it appears:

* **Recorded** → D1, D2
* **Course** → D1, D2, D3
* **Refund** → D1, D3
* **Access** → D2
* **Policy** → D3

So, it doesn't read every document from start to finish. It just checks the index to find which documents contain the required words.

 

![](/images/namaste-ai/img-2-doc.png)

And the document list is called a **Posting List**.

An **inverted index** is a lookup table that maps each word (or token) to the documents or text chunks where it appears, and its **posting list** is **the list of matching document or chunk IDs stored for that word**.

**For example:**

Query containing: `Recorded refund`

The system can inspect the relevant posting lists rather than scanning every document.

A posting list may also store term frequencies and positions, which support ranking and phrase matching.

#### Term Frequency

Suppose there is a word, and that word, `refund`, appears multiple times in different documents. More occurrences can mean that a document is a better match. Don't get confused with the term **document** here; in our context, a document refers to a chunk.

- - -

In Retrieval-Augmented Generation (RAG), **Term Frequency (TF)** is simply **how often a specific word or phrase appears in a document or text chunk**. It helps keyword-based search identify chunks that contain the exact words in your question more frequently.

This is also related to search engine logic. It's similar to how our query gets matched with documents present in Google's database.

But remember, just because a word occurs 10 times doesn't mean the document is 10 times more relevant. A word occurring once in one document might be more relevant than one occurring 10 times in another.

#### **Inverse Document Frequency (IDF)**

Some terms are more informative than others. Not every word is equally important.

For example, in the query **"What is the issue with my payment?"**, the words **"issue"** and **"payment"** are more important than **"my"**. So, we calculate an IDF score.

In **RAG**, **Inverse Document Frequency (IDF)** measures how rare or specific a word is across your entire document collection. Common words like "the" or "and" get a low score, while rare, specific words get a high score so the retriever focuses on terms that actually narrow down the right chunks.

For example, in a collection of corporate documents, the word `company` might appear 100 times, making it very common. But if `ERR_PAYMENT_401` appears only a few times, it becomes a more informative term than `company`.

There is a formula used to calculate IDF. You can look it up online. We don't need to explain the formula here. If you love maths, go and learn that too! We are not going to discuss it here.

#### **Document Length Normalization**

Suppose there are two documents (chunks): one contains 30 tokens, and the other contains 3,000 tokens. Now, suppose the word `refund` is mentioned only once in both documents.

BM25 accounts for document length relative to the corpus average, rather than automatically favouring longer documents just because they contain more words.

**Document Length Normalization** is **a way to keep search results fair in a RAG system so that long documents do not automatically beat short, precise ones just because they contain more words**.

There is a formula used here as well, but I will not go deep into it. Go and research it if you love maths and have time to explore!

#### **BM25 (Best Matching 25)**

It is a keyword-based ranking algorithm used by search engines and retrieval systems to score how relevant a document is to a search query. It improves on traditional TF-IDF by adding diminishing returns for repeated words and adjusting for document length.

**BM25 (Best Matching 25)** is **a classic keyword-based ranking formula used in Retrieval-Augmented Generation (RAG) to find and score chunks of text that match the exact words in a user's query**. It is a smarter upgrade to an older method called **TF-IDF** and acts like a sharp librarian looking for exact word matches rather than guessing meaning.

Below, I have pasted an image of the formula. You can explore it by searching online and learn more. It is all related to sparse retrieval. BM25 is just an algorithm used to do that, and it comes under the **Sparse Retrieval** category.

 

![](/images/namaste-ai/img-3-bm25-for.png)

There is one more thing: an Elastic blog post that you can read. I am pasting the link below.

**[BM25 Algorithm and its Variables](https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables)**

Now, let's discuss the advantages and limitations of BM25.

 

![](/images/namaste-ai/img4-diff.png)

BM25 is also called **Okapi BM25**, so never get confused!

**Hybrid Search**

When we bring the power of sparse and dense retrieval together, our system's accuracy can improve, and this is called **Hybrid Search RAG**.

In RAG (Retrieval-Augmented Generation), **Hybrid Search** is **a way of finding the right information by mixing keyword search and meaning-based (semantic) search together**. Instead of relying on just one search technique, it uses both at the same time to retrieve better text chunks for the AI before it writes an answer.

But this way, our RAG pipeline changes, right? Let's discuss that now.

 

![](/images/namaste-ai/img-5hybrid-rag.png)

ok thats all for this chapter, see you soon !
