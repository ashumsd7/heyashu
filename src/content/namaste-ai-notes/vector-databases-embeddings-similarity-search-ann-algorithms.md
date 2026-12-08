---
featureAsBlog: true
title: vector-databases-embeddings-similarity-search-ann-algorithms
name: "Vector Databases Explained: Embeddings, Similarity Search & ANN
  Algorithms | RAG"
episodeTitle: Embedding Generation and Vector Databases
episode: 4
seasonNumber: 4
publishedOn: 12-08-2026
updatedOn: 12-08-2026
thumbnail: /images/namaste-ai/thumnail44.png
author: Ashutosh Anand Tiwari
tags: "#RAG #VectorDatabase #ANN #ApproximateNearestNeighbor #HNSW #IVF #LSH
  #ProductQuantization #Embeddings #SemanticSearch #SimilaritySearch
  #GenerativeAI #LLM #ArtificialIntelligence #NamasteAINotes"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrrhttps://heyashu.in/admin/#/collections/namaste-ai-notes
---
Till now, we have covered how chunking happens, and now the chunks are ready for embedding. We are learning RAG, and there are two phases. We are learning the first phase. Here, we will learn how to select an embedding model, what dense embedding is, vector dimensions, batch embedding generation, metadata and source references, and how to keep embedding models consistent.

Now, let's explore!

### **Selecting an Embedding Model**

So, the embedding model converts chunks into searchable numerical representations. And what are those representations? They are numbers. We will explore more about this later.

There are many popular embedding models available in the market, each from a different company. Below are some of the names:

* **Voyage 4 Large / Voyage 4** — Voyage AI (MongoDB)
* **Gemini Embedding 2** — Google
* **text-embedding-3-small / text-embedding-3-large** — OpenAI
* **Embed 5** — Cohere
* **Qwen3 Embedding 8B** — Alibaba Cloud
* **BGE-M3** — BAAI
* **EmbeddingGemma-300m** — Google
* **nomic-embed-text-v1.5** — Nomic AI
* **all-MiniLM-L6-v2** — Hugging Face

These models are trained to do this task. We can choose any of them, but how do we select one?

* **Retrieval Quality:** How good are the results? Will the model retrieve relevant information accurately?
* **Language Support:** Does it support the languages we need?
* **Domain Support:** We need to check the domain we are working in. Will it support that field or not?
* **Input Limit:** Can it encode your chunks completely?
* **Cost and Speed:** How much does it cost, and how fast is it?
* **Scalability:** Can your index and query at the required volume?
* **Hosting:** Is it API-hosted or self-hosted?
* **Deployment Constraints:** Where can the source data be processed?

These are all the things you need to check before selecting an embedding model.

**Note:** An Embedding Model is not an Answering Model. The actual LLM (which we use in the Querying Phase) is a different model, and both have different jobs. They can also come from different providers.

#### **Dense Embedding**

So, the chunk text goes to the embedding model, and we get an n-dimensional embedding like `[0.12, 0.34, 0.56…]`. This is called a **dense embedding**, and vector databases are used to store it.

So, what are the things stored in the Vector DB?

**Vector + Chunk Data + Metadata**, which explains where it came from and how we should use it. Just remember this!

A **dense embedding** in Retrieval-Augmented Generation (RAG) is **a list of numbers (a vector) that captures the meaning of a piece of text, where almost every number holds a value rather than being zero**. Because it tracks meaning instead of exact words, a RAG system can find helpful passages even when your question

#### **Vector Dimensions**

Dimensions are the number of coordinates in a vector. A 768-dimensional vector means it contains 768 numbers.

More dimensions affect storage, speed, and cost as well. Every model comes with its own configurations, but some models allow you to reduce or change the dimensions.

**Batch Embedding Generation**

When we receive chunks, there can be thousands of them. We can process them sequentially, but to handle this efficiently, batch processing is adopted.

 

![](/images/namaste-ai/img2-batch-chunking.png)

Batch sizing must respect per-token limits, total request limits, rate limits, and memory constraints. And remember, an embedding batch and a database insertion batch are separate operations. They don't need to have identical sizes.

**Metadata and Source Reference**

In **Retrieval-Augmented Generation (RAG)**, **an embedding turns a chunk of text into a list of numbers that captures its meaning, while metadata is extra information attached to that chunk**—like its **source reference** (file name, URL, or page number)—so the system can filter results and show where an answer came from.

For each document, we'll create a metadata file containing JSON that contains information about the play. For example:

```jsx
  {
        "metadata" : {
            "title": "A Midsummer Night's Dream",
            "genre": "comedy",
            "year_written": "1595",
            "setting": ["Athens", "Nearby Forest"],
            "characters": ["Puck", "Oberon", "Titania", "Lysander", "Hermia", "Demetrius", "Helena", "Bottom"],
            "number_of_acts": 5,
            "themes": ["love", "magic", "nature", "dreams", "mischief"],
            "famous_quotes": [
            "Lord, what fools these mortals be!",
            "The course of true love never did run smooth"
            ],
            "contentHash": "sha256......"
            "length": {
            "words": 16087,
            "lines": 2349
            }
        }
    }
```

In this example, the metadata allows you to build more precise queries for your AI application, like:

* Find all tragedies written before 1600
* Search for plays with themes of revenge

Now, I think you got it. What metadata is and how it makes our tasks easier. Metadata supports:

* Filtering
* Citation
* Updating
* Deleting
* Debugging
* Tracking model and pipeline changes

Different types of data can have different types of metadata. For example, an HTML document will have different metadata, and a poem document will have different metadata. Got it?

**Keep the Embedding Model Consistent**

I mean, document and query embeddings must belong to a compatible embedding space. Matching dimensions is necessary, but not sufficient. Two unrelated models can both output 768 numbers while assigning entirely different meanings to those coordinates.

The embedding model used for querying and the embedding model used for embedding chunks should not be different models.

#### **When Do We Need to Re-Embed?**

* Chunk text changes ⇒ Re-embed that chunk.
* Heading included in the embedding input changes ⇒ Re-embed.
* Citation URL changes ⇒ Only update the metadata.
* Access metadata changes ⇒ Only update the metadata.
* Chunking strategy changes ⇒ Rebuild the affected chunks.
* Embedding model changes incompatibly ⇒ Rebuild the corpus.

A `Content Hash` can help identify changes in the input. The hash should be generated from the input sent to the embedding model, including the title, heading, and all other relevant data.

**Embedding Generation**

Till now, we have broadly discussed source data, extraction and cleaning, chunks and metadata, and embedding models. Now, we have the embedding output from the embedding model, which needs to be stored in the Vector DB.

Let's discuss that now.

#### **Vector Databases**

It's a specialized data system designed to store, manage, and query high-dimensional vector embeddings, which are mathematical arrays of numbers that capture the semantic meaning of unstructured data like text, images, audio, and video.

**As a definition:**

In RAG (Retrieval-Augmented Generation), a **vector database** is **a smart filing cabinet that stores the *meaning* of your information as lists of numbers (called embeddings), so an AI can quickly look up the most relevant facts before answering a question.**

**How Do They Work?**

**1. Vectorization:**

Machine learning models convert raw unstructured data into numerical vectors.

**2. Indexing:**

Algorithms organize vectors in high-dimensional space based on spatial proximity.

Common indexing methods include:

* **HNSW (Hierarchical Navigable Small World)**
* **IVF (Inverted File Index)**
* **LSH (Locality-Sensitive Hashing)**

These are indexing techniques that we will discuss properly. Stay tuned!

**Similarity Search:**

Instead of exact keyword matching like traditional databases, vector databases use Approximate Nearest Neighbour (ANN) algorithms and metrics like Cosine Similarity, Euclidean Distance, or Dot Product to find items with similar meanings.

We have already discussed these things in the last season, but we will discuss them here too.

There are two types of vector databases:

1. **Dedicated Vector Databases:** Pinecone, Qdrant, Milvus, Weaviate, ChromaDB.
2. **Vector-Capable Databases:** PostgreSQL (with pgvector), MongoDB Atlas.

Meaning, some companies have built dedicated vector databases, while others have made their existing databases capable of handling vectors. We will explore one of them in the future.

Now, let's discuss a few terminologies about vector databases.

#### **A Point in Vector DB**

A point in a vector DB is the basic unit of data storage, functioning similarly to a row in a traditional relational database. Each point typically consists of three components:

**ID:** A unique identifier (such as a UUID string or integer) used to reference or update a specific entry.

**Vector:** A high-dimensional numerical array (an embedding) that mathematically represents the semantic meaning of data like text, images, or audio.

**Payload:** The optional metadata stored alongside the vector (such as JSON data, category tags, or source text), used for filtering and retrieving context during a search.

**Internal Search Index:** It helps the database internally retrieve information.

In a RAG (Retrieval-Augmented Generation) system, a **point** in a vector database is a single stored entry—usually a chunk of your document—represented as a list of numbers (a **vector embedding**) along with its original text and extra details (**metadata**). Think of it like a pin on a giant map where items with similar meanings sit close to each other.

We will discuss everything in detail. When you run a query, the Vector DB measures the spatial distance or similarity between your query vector and stored points in a high-dimensional space.

Now, let's discuss the techniques used to find the nearest neighbours.

#### **ANN (Approximate Nearest Neighbour Search)**

This is a set of algorithms that quickly finds data points in a massive dataset that are close to a given query point, rather than guaranteeing the absolute closest match. It trades a tiny fraction of search accuracy for massive gains in speed and memory efficiency.

In simple words, **ANN (Approximate Nearest Neighbor) search is a smart shortcut that vector databases use to quickly find information that is "close enough" in meaning to your question**, rather than wasting time checking every single piece of data for a 100% exact match.

There are two ways of doing this: one is KNN, and the other is ANN.

**KNN (K-Nearest Neighbors)** is also used to find the nearest neighbors, but it finds the K (number) of nearest similar neighbors. It's good, but slow.

A **K-Nearest Neighbor (KNN) example** classifies a new data point by measuring its distance to known points and assigning it the most common label among its K closest neighbors.

ANN is just the opposite. It says, "I need approximate neighbors; I don't want to be 100% precise." It needs approximate results, which increases speed.

KNN finds the exact nearest matches by checking each data point, which is why it can be slow. ANN finds approximate matches instead.

Understood?

For theory and learning, I got this image. Check it.

####  

![](/images/namaste-ai/img-2comapre.jpg)

Now, the question comes: Why not use Exact Search?

That's not possible and not effective. Each vector cannot be matched exactly.

**The Curse of Dimensionality:** Finding the exact nearest neighbour requires calculating the distance between a query and every single item in the database.

**Scalability Bottlenecks:** While exact search works for thousands of items, comparing billions of vectors across hundreds of dimensions becomes slow and expensive for real-time applications.

See the image below to learn properly. You can learn the terminology so that you can properly explain it to others. If you're curious, you can dig deeper. It's your wish!

 

![](/images/namaste-ai/img-d-diff.png)

#### **How ANN Search Works?**

I'm just naming the algorithms. If you want to be curious, go and learn them properly. We have already covered the definition. As we know, ANN doesn't check every item. ANN algorithms organize data into `smart indexes` so that searches can skip irrelevant areas.

There are multiple algorithms. I'm listing a few of them:

**1. Graph-Based Indexes (HNSW) — Most Popular**

This is called Hierarchical Navigable Small World. It builds a multi-layered network of connected points, allowing the search to take large hops across the dataset before zooming in on the local neighbourhood.

**2. Clustering and Partitioning (IVF)**

Inverted File Index groups similar vectors into distinct clusters. During a search, it only inspects the clusters closest to the query point.

**3. Hashing (LSH)**

Locality-Sensitive Hashing uses special hash functions to place similar items into the same storage buckets, making lookups nearly instantaneous. It uses hash buckets.

**4. Compression Techniques (PQ)**

Product Quantization shrinks large vectors into smaller, compact representations, cutting down memory usage and speeding up distance calculations. This is used with another algorithm because it's a technique, which makes it a hybrid approach. Learn more to know more!

**Note:** This is very brief information about the algorithms. If you're curious, go and read more. In interviews, people may ask about these topics if you are applying for AI Developer jobs. If you're more focused on ML and related fields, learn how these things work properly. Since we are focusing on RAG, going too deep into these topics is not necessary or relevant.

Below, I'm attaching an image to show the differences between them all.

 

![](/images/namaste-ai/img-4-diff-last.png)

Okay, then that's all for this episode. We'll meet in the next episode. Take care, bye-bye! And remember, never disrespect your parents.
