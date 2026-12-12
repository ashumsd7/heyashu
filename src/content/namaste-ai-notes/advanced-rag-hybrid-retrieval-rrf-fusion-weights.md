---
featureAsBlog: true
title: advanced-rag-hybrid-retrieval-rrf-fusion-weights
name: "Advanced RAG: Hybrid Retrieval, Reciprocal Rank Fusion (RRF) & Fusion Weights"
episodeTitle: Reciprocal Rank Fusion (RRF Algorithm)
episode: 11
seasonNumber: 4
publishedOn: 12-12-2026
updatedOn: 12-12-2026
thumbnail: /images/namaste-ai/thumbnauils.png
author: Ashutosh Anand Tiwari
tags: "#RAG #AI #AINotes #LLM "
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
So, till now, we have learned what Sparse and Dense Retrieval are. We have also covered a mix of both, which is called a **Hybrid RAG system** or **Hybrid Retrieval Strategy**.

As you can think, we perform retrieval using both strategies and then mix both results to get combined chunks. But how do we mix or merge both results? Here, one example that helps us understand this is called **RRF (Reciprocal Rank Fusion)**.

We will discuss RRF, but first, let's discuss the problems with merging retrieved chunks.

One thing I want to make you understand is that in Dense Retrieval, we get scores like 0.6, 0.7, 0.8, 0.9, 0.4, etc. But in Sparse Retrieval, we get scores like 1.2, 2.8, 1.2, etc., which are different in scale.

So, we cannot compare these scores directly or merge them based on their values. This is the problem with merging results, and this problem is solved by RRF.

#### **RRF (Reciprocal Rank Fusion)**

RRF combines positions in ranked lists. The RRF formula is used to solve this problem.

**Reciprocal Rank Fusion (RRF)** is **a simple way to combine search results from different search methods into one ranked list in Retrieval-Augmented Generation (RAG)**. Instead of trying to compare different or inconsistent relevance scores, RRF looks at **where** each result ranks in each list and rewards items that appear near the top.

Below is a link to the research paper on RRF. If you are interested, you can read it to understand RRF in more detail:

 
[Read this paper ](https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf)

So, how does it work?

So, Chunk A's score from the first ranking list is added to Chunk A's score from the second ranking list, and the addition gives us a final fusion score of 1.5.

Now, you might be wondering how Chunk B gets a score of 0.50 in Dense Ranking. Let me explain. It's calculated using the formula **1 / (k + rank)**. Here, k is 0, and the rank is 2, so:

1 / (0 + 2) = 1/2 = 0.50

In this way, every chunk gets its reciprocal rank score. Then, the scores of the same chunks from both ranked lists are added together to get the final **Fusion Score**. Based on these fusion scores, we assign a new rank to each chunk.

**Note:** Sometimes, k is also called the smoothing constant.

In Reciprocal Rank Fusion (RRF), **k** is **a fixed smoothing number (usually 60) that controls how much extra credit top-ranked search results get over lower-ranked ones**.

 

![](/images/namaste-ai/img-3-calc.png)

So, I think we have learned about RRF and how it works. You can explore more online to get proper information and explain it in your next interview.

**Fusion Weights / Weighted RRF**

As you can see in the above formula, 1 is always there on top. What if you want results from Dense Retrieval to have 70% priority and BM25 Retrieval to have 30% priority?

So, this time, you can add weights to each retrieval method. The constant (k) that was the same for both will now be different for each retrieval method, with a different value for Dense Retrieval and Sparse Retrieval.

**Fusion weight** in Reciprocal Rank Fusion (RRF) is **a multiplier you give to each search method (like keyword search vs. vector search) to decide how much say it gets in the final ranking**. Standard RRF treats every retriever equally, while Weighted RRF lets you favour one retriever over another depending on what your RAG app needs.

I have used one more example. You can understand it from that too.

dont think there will be only 5 results from each mehtod, its just for example we have taken.

 

![](/images/namaste-ai/img-4-blender.jpg)

[Source Read this ](https://glaforge.dev/posts/2026/02/10/advanced-rag-understanding-reciprocal-rank-fusion-in-hybrid-search/)

Do you also think these extra steps are increasing our costs and making the system slower?

Well, it depends on the application. If the system doesn't require super-fast responses and accuracy is more important, then advanced RAG techniques are important, correct?

So, it depends on the application. Believe me, you can explore many more things with it later.

Okay, so remember that!

Okay, then that's all for this chapter. We will come back next time and learn more things later.

Take care, bye-bye! And never disrespect your parents.
