---
featureAsBlog: true
title: build-basic-rag-pipeline-openai-embeddings-qdrant
name: Build a Basic RAG Pipeline with OpenAI Embeddings & Qdrant Vector Database
  | Practical Tutorial
episodeTitle: Coding Basic RAG Pipeline - Phase 1
episode: 7
seasonNumber: 4
publishedOn: 12-09-2026
updatedOn: 12-09-2026
thumbnail: /images/namaste-ai/thum-rag-2.png
author: Ashutosh Anand Tiwari
tags: "#RAG #OpenAI #Qdrant #VectorDatabase #Embeddings #GenerativeAI #LLM"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
Okay, now let's see the practical version of querying. Here, we will work on a use case. Remember, real-world RAG projects could be quite complex, but here, it's a small example just for understanding.

Here, we are going to have text files, and we will use those files as source files. Remember, we have already initiated a repo. If you haven't, clone this repo. Here is the GitHub URL for the code used during the tutorial: **[GitHub Code](https://github.com/akshaymarch7/rag-pipeline)**. Clone it and continue from here.

So, let's put down the steps we will follow:

1. Create a knowledge base.
2. Document loading.
3. Chunking.
4. Embedding creation.
5. Store in a vector database.
6. Create a query.
7. Create an embedding for the query.
8. Retrieve relevant chunks from the vector DB.
9. Pass the chunks and user query to the LLM.
10. Get the results.

The above steps we have already seen in the last few chapters.

You can see the updated code in the repo. I have created a `docs` folder under `src` and put two text files there, one for myself, `Ashutosh`, and one for Sam Altman: `sam-altman.txt`. We will work on those as source files. In the future, if required, we will add more files.

Okay, now let's load the files.

We have created a `loadDocument.js` file in the `basic-rag` folder and written this code to load the files.

```jsx
//loadDocument.js
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

/**
 * Loads a UTF-8 text document from the given file path.
 * @param {string} filePath
 * @returns {Promise<string>}
 */
export async function loadDocument(filePath) {
    const cwdPath = resolve(filePath);
    const rootPath = resolve(import.meta.dirname, "../..", filePath);
    const targetPath = !existsSync(cwdPath) && existsSync(rootPath) ? rootPath : cwdPath;

    return readFile(targetPath, "utf-8");
}
```

This was the content of `loadDocument.js`. And in `index.js`, we are calling it and printing the content like this.

```jsx
//index.js
import { loadDocument } from "./loadDocument.js";

const content = await loadDocument("src/docs/heyashu.txt");
console.log(content);
```

Now, we need to do chunking, which is Step 3.

We have already covered many things about the types of chunking. Here, we will use **paragraph chunking**.

Let's create a file named `chunkDocument.js`. There, we will chunk the loaded file. We will create a file containing the chunked data, and now, using this function, we will console it in `index.js`.

```jsx
//chunkDocument.js
export async function chunkDoument(text) {
    const chunks = text
        .split(/\r?\n\s*\r?\n/)
        .map((chunk) => chunk.trim())
        .filter(Boolean)

    return chunks;
}
```

Now, it's time for embeddings. We have our chunks ready.

Last time, we used a model with Qdrant. This time, we will use the **OpenAI Embedding Model** to generate embeddings.

Let's see how we will do that.

First, install the OpenAI package:

```
npm i openai
```

Then, we created a file named `createEmbedding.js` and wrote our code to take the chunks as input and generate embeddings.

Below, I am pasting the code we have written in the `createEmbedding.js` file, along with an image that will help you understand how things are working.



![](/images/namaste-ai/img-2-emdding.png)

```jsx
//createEmbedding.js
import { resolve } from "node:path";
import { config } from "dotenv";
import OpenAI from "openai";

config({ path: resolve(import.meta.dirname, "../../.env") });

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function createEmbeddings(chunks) {
    const response = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: chunks,
        encoding_format: 'float',
        dimensions: 1536,
    })

 
    return response.data?.map((item) => item.embedding);
}
```

So, we have saved our OpenAI API key in the `.env` file, loaded it, and used the embedding model from OpenAI.

In the image, you can see how the console output looks, where arrays of numbers are printed.

Now, I hope everything is clear, and we are done with embeddings.

Below is what the updated `index.js` looks like.

```jsx
import { loadDocument } from "./loadDocument.js";
import { chunkDoument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";

//loading 
const content = await loadDocument("src/docs/heyashu.txt");
console.log(content);

//chunking
const chunkedDocument = await chunkDoument(content);
console.log('chunkedDocument is ', chunkedDocument.length)

//embedding
const embedding = await createEmbeddings(chunkedDocument);
console.log('embedding is ', embedding)
```

Remember, here, we are not handling error handling and all that. We have just done basic raw coding.

There are many third-party libraries available for document loading and chunking that you can use. You can explore them by yourself. Here, we have just written our own functions to showcase things for the first time because this is a basic RAG implementation.

Now, let's store these dimensions in a vector DB correctly.

We already have a database created in Qdrant. We have covered this earlier, so you can check out that episode by clicking here.

We will use that database, create a collection, and save these embeddings there.

Let's proceed with the coding.

And remember, we store **ID, Vector, and Payload** in the vector DB. The vector contains the embeddings, while the payload contains metadata.

So, we have stored everything in the DB. See the working code below, but you can also get it from the repo.

![](/images/namaste-ai/img-3-ss.png)

```jsx
//storeEmbedding.js

import { resolve } from "node:path";
import { config } from "dotenv";
import { QdrantClient } from "@qdrant/js-client-rest";

config({ path: resolve(import.meta.dirname, "../.env") });

const url = process.env.QDRANT_HOST;
const apiKey = process.env.QDRANT_API_KEY;

if (!url || !apiKey) {
    throw new Error("Missing QDRANT_HOST or QDRANT_API_KEY in environment");
}

const client = new QdrantClient({
    url,
    apiKey,
});

const { ifExists } = await client.collectionExists('heyashu')
console.log('collection status ', ifExists)

export async function storeEmbedding(path, chunkedDocument, embedding) {

    // data usage 
    const points = chunkedDocument.map((chunk, idx) => ({
        id: idx + 1,
        vector: embedding[idx],
        payload: {
            text: chunk,
            file_path: path,
            paragraph: idx + 1
        },
    }));

    await client.upsert("heyashu", { points });
}
```

Till now, we have finished the indexing pipeline, and the data is stored in the database. Now, we will work on the querying pipeline in the next chapter.

So, bye and take care of your health. And remember, never disrespect your parents!

Here is the GitHub URL for the code used during the tutorial: **[GitHub Code](https://github.com/akshaymarch7/rag-pipeline)**

Here is the GitHub URL for the code used while creating these notes: **[GitHub URL](https://github.com/ashumsd7/Qdrant-vector-db-embedding-rag-pipeline)**
