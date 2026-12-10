---
featureAsBlog: true
title: build-basic-rag-querying-pipeline-openai-qdrant
name: Build a Basic RAG Querying Pipeline with OpenAI & Qdrant | Practical Tutorial
episodeTitle: Coding Basic RAG Pipeline - Phase 2
episode: 8
seasonNumber: 4
publishedOn: 12-10-2026
updatedOn: 12-10-2026
thumbnail: /images/namaste-ai/thumbnauil.png
author: Ashutosh Anand Tiwari
tags: "#RAG   #OpenAI #Qdrant #VectorDatabase"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
Here, we will work on a hands-on practical tutorial to understand how we create queries and how queries work in real-world applications.

I know this is very basic code, but let's learn this by doing as well.

This is a continuation of the last chapter, so please visit [**Build a Basic RAG Pipeline with OpenAI Embeddings & Qdrant Vector Database | Practical Tutorial**  ](https://heyashu.in/digital-garden/notes/namaste-ai-notes/build-basic-rag-pipeline-openai-embeddings-qdrant)and then come back here. Or you can go through all the notes. Let's continue!

For this, we will create a file named `query.js` in our same repo. You can get the repo link in the last chapter. I will paste it here as well.

Suppose this is the query:

```
const query = "What is heyashu?";
```

Now, we need to create an embedding for the query. It's the same way we did it with the source data in the last chapter.

Once the query is ready, we will retrieve the chunks. We will create a `retrieveChunk.js` file. There, based on the query, we will go to the DB and retrieve some Top-K items or vectors.

LPFAZ00051918406

### Retrieve Chunks

So, we can start with `query.js`.

```jsx
//query.js
import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";

const query = "Ashutosh Travel page link "
//embedding
const [embedding] = await createEmbeddings([query]);
console.log('embedding is ', embedding)

// retrieve chunks 
const relevantChunks = await retrieveChunks(embedding)
console.log("relevantChunks is", relevantChunks)
```

Here, we have a query and are using the same OpenAI embedding function to generate its embedding. We pass that embedding to `retrieveChunk.js` and get the results when we run `query.js`.

```jsx
//retrieveChunks.js

export async function retrieveChunks(embedding) {

    const results = await client.query("heyashu", {
        query: embedding,
        with_payload: true,
        limit: 3,

    });
    console.log('Result of query is', results.points)
    console.log('Result of query is', results)

    for (const result of results.points) {
        console.log(`Item: ${result.payload?.item_name || "N/A"}`);
        console.log(`Score: ${result.score}`);
        console.log(`Description: ${result.payload?.description || "N/A"}`);
        console.log(`Price: ${result.payload?.price || "N/A"}`);
        console.log("---");
    }

}

//result is
Result of query is [
  {
    id: 68,
    version: 1,
    score: 0.6543149,
    payload: {
      text: 'Travel page:\r\nhttps://heyashu.in/travel',
      file_path: 'src/docs/heyashu.txt',
      paragraph: 68
    }
  },
  {
    id: 65,
    version: 1,
    score: 0.5821785,
    payload: {
      text: 'The page links to a more detailed About Ashutosh page:\r\n' +
        'https://heyashu.in/misc/best-captured',
      file_path: 'src/docs/heyashu.txt',
      paragraph: 65
    }
  },
```

So, we got the results. We don't know whether the results are correct or not, but we got some new embeddings based on the query.

We will explore this further. When you print the points, you will understand things properly. Some query words will definitely be related to the retrieved data.

So, based on the available data, whatever nearest embeddings are found, we get the links to their respective pages here.

Okay, great! Now, we need to create context to get a better answer from the LLM.

Building context itself is a big thing, but let's try it here. We will create a file named `buildContext.js`.

Our LLM understands text better, so we need to pass the above points as text in the context so that we can get better answers.

**Build Context**

We update `query.js` like this.

```jsx
// build context

const builtConetxt = await buildContext(relevantChunks)
console.log("builtConetxt ", builtConetxt)
```

And in the main file, where we are doing all this, it looks like this.

```jsx
//buildContext.js

export async function buildContext(chunks) {

    return chunks.map((chunk) => {

        console.log('chunk is', chunk)
        const text = chunk.payload.text
        const file_path = chunk.payload.file_path
        const paragraphIndex = chunk.payload.paragraph

        return `File: ${file_path} - Paragraph ${paragraphIndex}  - ${text}. `
    }).join("\n\n")

}
// output // three para linked 
builtConetxt  File: src/docs/heyashu.txt - Paragraph 65  - The page links to a more detailed About Ashutosh page:
https://heyashu.in/misc/best-captured.

File: src/docs/heyashu.txt - Paragraph 11  - Name: Ashutosh Anand Tiwari
Hindi name: आशुतोष आनंद तिवारी
Nickname: Ashu (आशु)
Profession: Software Engineer
Education: B.Tech (Computer Science)
College: JSS Academy, Noida (2019)
Website-listed interests: Travelling, Capturing, Cooking, Workout
Website-listed diet: Vegetarian
Website-listed family location: Ayodhya, Uttar Pradesh.

File: src/docs/heyashu.txt - Paragraph 4  - Homepage title: “Ashutosh Anand Tiwari | Portfolio | Digital Garden”
Homepage: https://heyashu.in/.
```

#### **Generate Response**

Now, let's focus on how to generate the response using an LLM.

We will create a file named `generateResponse.js`. As we have been doing, we will provide our retrieved context (the combined paragraphs) and a query, and ask the LLM to generate a refined answer based on that context.

```jsx
//generateResponse.js

import { resolve } from "node:path";
import { config } from "dotenv";
import OpenAI from "openai";

config({ path: resolve(import.meta.dirname, "../../.env") });

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateResponse(userQuery, context) {

    const res = await openai.responses.create({
        model: "gpt-6-luna",
        instructions: `You are a helpful assistant: that answers using given context.
         if the answer is not int he context politely say that the knowledge base does not have answer.
          Don not ver answer out of context, Asnwer always in English.
          Greet Properly based on time
          Whenever you are answering alsways tell the source of information , like this answer is avaialble here 
          along wiht the answer.
          If the answers are lies in multiple paragraph include both of them as ref

          `,
        input: `Questions is ${userQuery} Context is ${context}`

    })

    return res.output_text

}
```

Above, I have used a basic model to generate an answer based on the context and query. You can refine it using AI and all, but this is just a basic implementation.

Now, let's run the query and see what answer we get.

I asked this question in the code below:

```
const query = "What is heyashu.in? Are Namaste AI Digital Notes available there? If yes, where can I find them?";
```

```jsx
//query.js
import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveChunks } from "./retrieveChunks.js";

const query = "  what is heyashu.in , is Namaste AI diigtal notes are present there? if yes ! where can I find namaste AI digital Notes?"

//embedding
const [embedding] = await createEmbeddings([query]);
console.log('embedding is ', embedding)

// retrieve chunks 
const relevantChunks = await retrieveChunks(embedding)
console.log("relevantChunks is", relevantChunks)

// build context
const builtConetxt = await buildContext(relevantChunks)
console.log("builtConetxt ", builtConetxt)

// generate response
const resp = await generateResponse(query, builtConetxt)
console.log('Generated res from LLM is ', resp)

// output
Generated res from LLM is  Hello! **heyashu.in** is a website with sections including a Digital Garden, tech, blogs, products, and travel.

**Yes, Namaste AI digital notes are available there.** You can find a sample chapter, “Welcome to Namaste AI Notes,” here:
https://heyashu.in/digital-garden/notes/namaste-ai-notes/welcome-to-namaste-ai-notes

**Source:** `src/docs/heyashu.txt`, paragraphs 35 and 71.
```

And this is the response we got:

Hello! **heyashu.in** is a website with sections including a Digital Garden, Tech, Blogs, Products, and Travel.

**Yes, Namaste AI Digital Notes are available there.** You can find a sample chapter, “Welcome to Namaste AI Notes,” here: [ https://heyashu.in/digital-garden/notes/namaste-ai-notes/welcome-to-namaste-ai-notes](https://heyashu.in/digital-garden/notes/namaste-ai-notes/welcome-to-namaste-ai-notes)

**Source:** `src/docs/heyashu.txt`, paragraphs 35 and 71.

![](/images/namaste-ai/img-2-outpout.png)

Isn't this amazing? Correct!

We created the query, generated its embedding, retrieved the chunks, built the context, and got the response from the LLM. This is how a basic RAG system works!

Now, you can use your own data to make this possible. Just change the text files, include multiple text files, and refine the prompt as needed. You can also improve the implementation further using AI and other techniques.

Remember, this is just a basic implementation to help you understand how a RAG pipeline works.

Now, coming to the task: use different files, as I said, and create different use cases. Think of a practical use case and try to build that. Fingers crossed! It's over to you.

There are multiple upgrades you can make:

* Refine the prompt.
* Use indexing to improve retrieval.
* Create a config file so that you don't have to create new instances of OpenAI and Qdrant every time.
* Use a `.env` file to manage environment variables.
* You can also explore other improvements and optimisations.

Likewise, you can experiment with anything else you think will make the implementation better!

Okay, okay then! Thanks for scrolling down till here. I hope these notes are helping you.

Don't forget to give a shout-out! Take care of your health, keep smiling, and never disrespect your parents.

Bye-bye!

Here is the GitHub URL for the code used during the tutorial:[ GitHub Code](https://github.com/akshaymarch7/rag-pipeline)

Here is the GitHub URL for the code used while creating these notes: [GitHub URL](https://github.com/ashumsd7/Qdrant-vector-db-embedding-rag-pipeline)
