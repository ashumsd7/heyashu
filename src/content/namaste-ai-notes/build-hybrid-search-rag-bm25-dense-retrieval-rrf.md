---
featureAsBlog: true
title: build-hybrid-search-rag-bm25-dense-retrieval-rrf
name: Build Hybrid Search in RAG from Scratch with BM25, Dense Retrieval & RRF
episodeTitle: Building Hybrid Search RAG Project
episode: 12
seasonNumber: 4
publishedOn: 12-12-2026
updatedOn: 12-12-2026
thumbnail: /images/namaste-ai/thumbnail.png
author: Ashutosh Anand Tiwari
tags: "#RAG #RetrievalAugmentedGeneration #HybridSearch"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
It's time to do some coding. As you know, we are already working on a repository where we have implemented the indexing and querying phases. Let me first share the repository links containing the code we've worked on. You might find some updated code that we have implemented in this chapter, so you can use it as a reference.

Here is the GitHub URL for the code used during the tutorial:[ GitHub Code](https://github.com/akshaymarch7/rag-pipeline)

Here is the GitHub URL for the code used while creating these notes: [GitHub URL](https://github.com/ashumsd7/Qdrant-vector-db-embedding-rag-pipeline)

Okay, now let's start.

So, we are using the Qdrant database and passing embeddings to retrieve the relevant chunks. We are following this approach. You can find this code in `retrieveChunks.js` under the `basic-rag` folder.

```jsx
export async function retrieveChunks(embedding) {

    const results = await client.query("heyashu", {
        query: embedding,
        with_payload: true,
        limit: 3,

    });
    console.log('Result of query is', results)
    console.log('Result of query is', results.points)

    return results.points

}
```

Other than that, we can use NPM libraries like `fast-bm25`. There are other libraries as well that we can use to retrieve chunks. The third way is to develop our own implementation and write our own code. In this chapter, we will write our own code and see how we can achieve this.

But what are we going to develop? We will write code to retrieve chunks using **Hybrid RAG Retrieval**. So, we will implement both sparse and dense retrieval.

In `query.js`, we have already implemented the dense retrieval approach. Below, we will retrieve chunks using BM25 sparse retrieval and then use **RRF (Reciprocal Rank Fusion)** to combine the results.

```jsx
// retrieve chunks  ( Densed Retrieval / Vector Simi... Search)
const relevantChunks = await retrieveChunks(embedding)
console.log("relevantChunks is", relevantChunks)

//@Todo: 1
// we will do keyword search 
// ( till now we had done the semantic search) using retrieveBM25.js

//@Todo: 2
// then we will do RRF 
```

Above, you can see TODO 1 and 2. There, we will perform retrieval using BM25 and then apply RRF. The relevant chunks shown above were retrieved using dense retrieval through the default Qdrant database.

Okay, before starting with BM25, let's look at the steps we need to follow. Suppose we have a query, and we need to perform a few things before the actual retrieval:

1. Query
2. Text Analysis and Tokenization
3. Inverted Index
4. Inverse Document Frequency (IDF)
5. BM25 (which concludes the BM25 process)

Okay, so we have a text file named `heyashu.txt`. Let's work on `retrieveBM25.js`. In this code, I have added comments. You can read them or provide this code to your AI assistant, which will help you understand it better. If you focus properly on the comments, you will get to know what we are writing and why.

```jsx
import { loadDocument } from "./loadDocument.js";
import { chunkDoument } from "./chunkDocument.js";
import { tokenizeText } from "./tokenize.js";

export async function retrieveBM25(query = "Where can i get Namaste AI Digital Notes Digital in heyashu ?") {
    // 1. Load the document text from disk
    const filePath = "src/docs/heyashu.txt";
    const content = await loadDocument(filePath);

    // 2. Split the document into paragraph chunks
    const chunkedDocumentTopLevel = await chunkDoument(content);
    if (chunkedDocumentTopLevel.length === 0) return [];

    // 3. Tokenize each chunk (keep duplicates so term frequency 
    // `tf` and chunk length `d` stay accurate)
    const chunks = [];
    for (const [index, text] of chunkedDocumentTopLevel.entries()) {
        chunks.push({
            payload: {
                text,
                filePath,
                paragraphIndex: index + 1
            },
            tokens: tokenizeText(text)
        });
    }

    // 4. Tokenize the query and remove duplicate query words
    console.log('query is', query);
    const queryTerms = [...new Set(tokenizeText(query))];
    console.log("query", queryTerms);
    if (queryTerms.length === 0) return [];

    // 5. Calculate IDF (Inverse Document Frequency) for each query term
    //    df = how many chunks contain the term; rarer terms get higher weight
    const N = chunks.length;
    console.log('N Is ', N);
    const termWeight = queryTerms.map((term) => {
        const df = chunks.filter(({ tokens }) => {
            return tokens.includes(term);
        }).length;

        console.log('df is', df);

        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        return { term, idf };
    });

    console.log('termWeight', termWeight);

    // 6. Compute average token length across all chunks 
    // (used to normalize long vs short chunks)
    const k1 = 1.2;
    const b = 0.75;

    const allTokenLength = chunks.reduce((sum, chunk) => {
        return chunk.tokens.length + sum;
    }, 0);
    console.log("allTokenLength", allTokenLength);
    if (allTokenLength === 0) return [];

    const avgLengthOfToken = allTokenLength / chunks.length;
    console.log('avgLengthOfToken', avgLengthOfToken);

    // 7. Score each chunk with BM25 by summing scores across all query terms
    const scoredChunk = chunks.map(({ payload, tokens }) => {
        let score = 0;
        const d = tokens.length;
        const lengthNorm = 1 - b + b * (d / avgLengthOfToken);

        for (const { term, idf } of termWeight) {
            // How many times this query term appears in the chunk
            const tf = tokens.filter((token) => token == term).length;
            if (tf === 0) continue; // Term not in chunk -> adds 0 (avoids 0/0)

            // Fix 1: Wrap (tf + k1 * lengthNorm) in 
            // parentheses so `/` divides by the full denominator
            // Fix 2: Use `+=` instead of `=` so all query 
            // terms add together instead of overwriting
            score += idf * ((tf * (k1 + 1)) / (tf + k1 * lengthNorm));
        }

        return { payload, score };
    });

    console.log("scoredChunk", scoredChunk.map(item => item.score));

    // 8. Keep only valid positive scores and sort highest score first
    const filteredScores = scoredChunk
        .filter(({ score }) => Number.isFinite(score) && score > 0)
        .sort((a, b) => b.score - a.score).slice(0, 3)

    console.log("filteredScores", filteredScores);

    // 9. Return the ranked chunks
    return filteredScores;
}
```

The next task will be to identify the top results from both types of retrieval and apply RRF to get the final Hybrid Search results.

Okay, that's all for this chapter. It might be complicated for you, but no worries! It's just an explanation of the formulas. In interviews, you need to properly explain what each thing does and why.

Okay, that's all. Take care! Bye-bye! We'll see you in the next chapter.
