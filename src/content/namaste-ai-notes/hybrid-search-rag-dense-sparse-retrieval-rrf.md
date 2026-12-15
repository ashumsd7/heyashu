---
featureAsBlog: true
title: hybrid-search-rag-dense-sparse-retrieval-rrf
name: Hybrid Search in RAG with Dense Retrieval, Sparse Retrieval & RRF
episodeTitle: Implementing Reciprocal Rank Fusion in Project
episode: 13
seasonNumber: 4
publishedOn: 12-15-2026
updatedOn: 12-15-2026
thumbnail: /images/namaste-ai/thumbnai-13.png
author: Ashutosh Anand Tiwari
tags: "#RAG #HybridSearch #DenseRetrieval"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
Okay, let's do RRF now, based on our results for chunks from dense and sparse search. This is a continuation of the last chapter we learned. You can check it here.

Here is the GitHub URL for the code used during the tutorial: **[GitHub Code](https://github.com/akshaymarch7/rag-pipeline)**

Here is the GitHub URL for the code used while creating these notes: **[GitHub URL](https://github.com/ashumsd7/Qdrant-vector-db-embedding-rag-pipeline)**



Okay, now let's merge both results and rank them using an algorithm named RRF.

So, in `query.js`, we have chunks from Qdrant using dense retrieval, and we also have the top 5 chunks retrieved from BM25. Now, we will create an `rrf.js` file, where we will pass 5 chunks from each of these two methods.

As we know, in semantic search, we get scores in decimal values like 0.8, 0.9, etc. See below.

```jsx
{
    id: 27,
    version: 1,
    score: 0.61953235,
    payload: {
      text: 'Course / notes collections shown:\r\n' +
        '1. Namaste AI Notes\r\n' +
        '   - Described as an in-progress, daily-updated AI course.\r\n' +
        '   - Covers AI fundamentals, modern techniques, and real-world applications.\r\n' +
        '   - Names/associations shown include NamasteDev, Namaste AI, and Akshay Saini.\r\n' +
        '   - A visible curriculum includes AI evolution, how LLMs work, tokenization, embeddings, neural networks, transformers, attention, model training, post-training, and reasoning.',
      file_path: 'src/docs/heyashu.txt',
      paragraph: 27
    }
  },
  {
    id: 80,
    version: 1,
    score: 0.5867849,
    payload: {
      text: 'Selected content pages:\r\n' +
        'https://heyashu.in/digital-garden/notes/namaste-ai-notes/welcome-to-namaste-ai-notes\r\n' +
        'https://heyashu.in/digital-garden/notes/namaste-node-js/prerequisite',
      file_path: 'src/docs/heyashu.txt',
      paragraph: 80
    }
  }
```

But in BM25 results, we get scores in integers. First, I mean whole numbers like 10, 29, 4, etc.

See below.

```jsx
 {
    payload: {
      text: 'A sample Namaste Node JS notes page:\r\n' +
        'https://heyashu.in/digital-garden/notes/namaste-node-js/prerequisite',
      filePath: 'src/docs/heyashu.txt',
      paragraphIndex: 37
    },
    score: 7.629701867160099
  },
  {
    payload: {
      text: 'Course / notes collections shown:\r\n' +
        '1. Namaste AI Notes\r\n' +
        '   - Described as an in-progress, daily-updated AI course.\r\n' +
        '   - Covers AI fundamentals, modern techniques, and real-world applications.\r\n' +
        '   - Names/associations shown include NamasteDev, Namaste AI, and Akshay Saini.\r\n' +
        '   - A visible curriculum includes AI evolution, how LLMs work, tokenization, embeddings, neural networks, transformers, attention, model training, post-training, and reasoning.',
      filePath: 'src/docs/heyashu.txt',
      paragraphIndex: 27
    },
    score: 6.528672345743543
  }
```

adn thes two arrya in one ary aew a re appsign to rrf.js

```jsx
// retrieve chunks  ( Densed Retrieval / Vector Simi... Search)
const vectorChunks = await retrieveChunks(embedding)
console.log("vectorChunks is From Densed Searcg ", vectorChunks)

// this is BM25 keyword search 
const bm25Result = await retrieveBM25(query)

console.log("bm25Result", bm25Result)

//@Todo: 2
// then we will do RRF 
const rrfResult = rrf([vectorChunks, bm25Result], 3)
```

Now we wil implement RRF.js

```jsx
import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { rrf } from "./rrf.js";

const query = "Can u send me Namaste Frontend System Design"

//embedding
const [embedding] = await createEmbeddings([query]);
// console.log('embedding is ', embedding)

// retrieve chunks  ( Densed Retrieval / Vector Simi... Search)
const vectorChunks = await retrieveChunks(embedding)
// console.log("vectorChunks is From Densed Searcg ", vectorChunks)

// this is BM25 keyword search 
const bm25Result = await retrieveBM25(query)

// console.log("bm25Result", bm25Result)

//@Todo: 2
// then we will do RRF 
const rrfResult = await rrf([vectorChunks, bm25Result], 3)

// build context

const builtConetxt = await buildContext(rrfResult)
// console.log("builtConetxt ", builtConetxt)

// generate response

const resp = await generateResponse(query, builtConetxt)

console.log('Generated res from LLM is ', resp)
```

And here is the RRF file

```jsx
export async function rrf(resultList, k = 3) {

    const fused = new Map();

    // becoz result list is array oif array 
    for (const results of resultList) {
        const c = 60;

        for (const result of results) {

            let rank = 0
            // console.log("   result.payload.paragraph", result.payload)
            const idx = result.payload?.paragraphIndex ? result.payload?.paragraphIndex : result.payload?.paragraph
            console.log("idx ", idx)
            const key = (result.payload.filePath || result.payload.file_path) + `#${idx}`
            console.log(key)
            rank = rank + 1

            // fused.get(key)
            if (!fused.has(key)) {
                fused.set(key, { payload: result.payload, score: 0 })
            }

            fused.get(key).score += 1 / (c + rank)

        }

    }

     

    const rrfResult = [...fused.values()].sort((a, b) => b.score = a.score).slice(0, k)

    
    return rrfResult

}
```

You can also use AI to help you understand this code, and you can also check the code on GitHub. The links are pasted below.

So, in this chapter, we have seen Hybrid Search. We combined dense retrieval and sparse retrieval, and then used RRF to rank the results.

Ask AI to review the code, and you can also take a look at the whole work. In `query.js`, we have written lots of `await` statements, which make it a sequential process. Can you remove them and make use of Promises? Try to achieve this if you can.

Okay, that's all for this RAG series. If anything is left, we might cover it later.

Keep exploring, be curious, stay happy, and never disrespect your parents.

Bye-bye!\
\
Here is the GitHub URL for the code used during the tutorial: **[GitHub Code](https://github.com/akshaymarch7/rag-pipeline)**

Here is the GitHub URL for the code used while creating these notes: **[GitHub URL](https://github.com/ashumsd7/Qdrant-vector-db-embedding-rag-pipeline)**
