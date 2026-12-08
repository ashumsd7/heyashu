---
featureAsBlog: true
title: qdrant-vector-database-tutorial-javascript-vector-search
name: Qdrant Vector Search Engine
episodeTitle: Qdrant Vector Database Practical Tutorial with JavaScript | Build,
  Store & Search Vectors
episode: 5
seasonNumber: 4
publishedOn: 12-08-2026
updatedOn: 12-08-2026
thumbnail: /images/namaste-ai/thumnails4.png
author: Ashutosh Anand Tiwari
tags: "#Qdrant #Qdrant DB #Vector #Database #Vector Search"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
Hello! So, we have learned about everything, like how things happen, chunking, and all. Now it's time to learn about one of the databases and do some practical work.

We have selected **Qdrant**, a vector database that we will be exploring in this episode. It's an open-source, high-performance vector search engine written in the Rust programming language.

People often misspell it as "Quadrant DB", but it's actually **Qdrant**, developed by Qdrant Tech. So, we will explore this in this episode.

<https://qdrant.tech/>

They say it's a vector search engine. They don't just call it a vector database. Actually, this domain itself is very large. We will set up the code and see how to do this.

On the website, click on **Developers** and then **Documentation**. After that, click on **Quick Start**.

**Step 0: Quick Start**

Or just follow this guide:

<https://qdrant.tech/documentation/cloud-quickstart/>

You can also set it up using Docker, but we are setting it up using the cloud.

The next step is to sign up.

### **Create a Cluster With the Cloud Console**

**Step 1:** Sign up for a Cloud account. You can register using your email, Google, or GitHub credentials.

Now, let's create a cluster.

**Step 2:** Enter a name, select a region, and click **Create**.

 

![](/images/namaste-ai/screenshot-2026-12-08-170030.png)

**Step 3:** As soon as you hit **Create**, the API key and cluster endpoint will be displayed. Copy both and save them in a file because you won't be able to access them again next time.

 

![](/images/namaste-ai/img-3.png)

**Step 4:** I hope you have saved the cluster endpoint and API key.

Now, create a folder named `learning-rag` or `rag-pipeline`. I mean, this is where we will write our code.

Create the folder and open it in your favourite editor, such as VS Code, Codex, or whatever you prefer.

Run the following command:

```
npm init
```

You will be asked a few questions, such as the package name, description, and entry point. Enter the required details and keep pressing Enter for the default options.

![](/images/namaste-ai/img-4-instructions.png)

Now, as you can see in the image above, I have created a folder and run `npm init` in the command-line terminal. It asked me a few questions, and after answering them, the `package.json` file was created.

Then, I created a `src` folder, and inside it, I created a TypeScript file named `index.ts`.

Next, I created a `.env` file and added those two credentials: the API key and cluster endpoint. You can see them marked in red.

I have also created a `.gitignore` file to ignore the `.env` file so that it doesn't get pushed to GitHub when we push our code.

These were the very basic setup steps. If you have any confusion, you can ask your AI editor to do this for you. But this was very easy. Let's move on!

### **Step 5: Install the Qdrant Client**

Let's install the Qdrant client.

For JavaScript, use this:

```jsx
npm install @qdrant/js-client-rest
```

For other languages, you can check the documentation mentioned in Step 0.

Okay, now you can run the above command in the terminal, and it will help you access the database.

As soon as you run the command, a `node_modules` folder will be created, and one package will be added to your `package.json`.

Don't forget to update your `.gitignore` file to include `node_modules`.

Below is the updated `.gitignore` file:

```
.env
node modules
```

### **Step 6: Connect to Qdrant Cloud**

Below is the code provided in the official documentation. You can check it there or copy it from here into the `index.ts` file that you created under the `src` folder.

```
import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
  url: process.env.QDRANT_URL!,
  apiKey: process.env.QDRANT_API_KEY!,
});
```

This code imports the Qdrant client and creates a connection to your Qdrant Cloud cluster using the cluster URL and API key stored in your `.env` file.

```jsx
//src/indexing.ts
import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
    url: "https://xyz-example.qdrant.io:6333",
    apiKey: "<your-api-key>",
});
```

Because you have to update your `.env` file with your personal cluster API key and endpoint, make sure you update them as shown earlier.

If you are getting TypeScript errors, run this command as well:

```
npm i -D @types/node
```

**Note:** At the end, I will provide the GitHub URL, where you can access all the files properly. So, scroll down to get the link or stay tuned!

Step7: **Create Our Collection** 

```jsx
 //update indexing.ts and paste below the all codes

await client.createCollection("items", {
    vectors: { size: 384, distance: "Cosine" },
});
```

See above, we are using **Cosine Similarity** as the distance key. We will discuss this properly later.

Now, if we run the code, we will get the collection items.

**Step 8: Add Sample Data**

Now, there is some data present in the document that we need to use. I have kept this data in `data.js`.

Inside `index.ts`, I have added the code that iterates through this data.

```jsx
// data usage 
const points = menuItems.map((menuItem, idx) => ({
    id: idx,
    vector: {
        text: `${menuItem[0]} ${menuItem[1]}`,
        model: "sentence-transformers/all-MiniLM-L6-v2", // this is embedding model 
    },
    payload: {
        item_name: menuItem[0],
        description: menuItem[1],
        price: menuItem[2],
        category: menuItem[3],
    },
}));

// adds the points to collections
await client.upsert("items", { points });
```

`model: "sentence-transformers/all-MiniLM-L6-v2"` is the embedding model. Let's Google it and see what it is!

**sentence-transformers/all-MiniLM-L6-v2** is a lightweight English sentence-embedding model that maps sentences and short paragraphs into a **384-dimensional** dense vector space. It is widely used for semantic search, information retrieval, clustering, and sentence similarity.

So, we have created a client from Qdrant, created a collection, and formed an array. We are clearing a dataset and pushing it into the collection.

Install this package as well so that it doesn't fail:

```
npm install dotenv
```

Now, let's run the indexing file. Execute this command:

```
node src\indexing.ts
```

Great! When I ran this, I got the collection created in the database. See the image below.

![](/images/namaste-ai/im-5-see-collectin.png)

Now, when you click on that collection, you will see all the data along with the points and their dimensions. Below the image, you can see how the points are created, the length of each vector, and you can explore these details.

The things we learned in theory are now starting to make sense, right?

![](/images/namaste-ai/img-6.png)

And when I copied the 384-dimensional vector, I got an embedding array containing 384 items. Internally, the data is converted into numbers, and the points are stored.

```
[-0.061597627,-0.047733568,0.02142118,0.059952907,-0.004244034,0.05761836,-0.017216157,-0.052552566,0.044050436,-0.06263793,0.11141789,-0.04948428,0.024220293,-0.05684562,0.042893328…….]
```

### **Step 9: Search the Menu Items**

Now, let's create a function to search the items. I have created a file named `search.ts`.

Now, we can search the menu item dataset! We'll use the same `sentence-transformers/all-MiniLM-L6-v2` model in Cloud Inference to embed our query text, then find the best dishes matching that embedding.

In `search.ts`, we pasted the code below.

```jsx
import { QdrantClient } from "@qdrant/js-client-rest";

const queryText = "vegetarian dishes";

const results = await client.query("items", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    with_payload: true,
    limit: 5,
});

for (const result of results.points) {
    console.log(`Item: ${result.payload?.item_name || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log(`Description: ${result.payload?.description || "N/A"}`);
    console.log(`Price: ${result.payload?.price || "N/A"}`);
    console.log("---");
}
```

And you can see that when we run `node search.ts`, we get all the veg options as results, along with their similarity scores. See below.

```jsx
 D:\rag-pipeline\src> node search.ts
◇ injected env (2) from ..\.env
Item: Greek Salad
Score: 0.5085151 // focus ont hsi score
Description: Romaine lettuce tomatoes cucumbers kalamata olives feta cheese red onion with lemon oregano dressing
Price: $10.50
---
Item: Shrimp Tacos
Score: 0.5028086
Description: Three soft tacos with grilled shrimp cabbage slaw chipotle aioli and fresh lime
Price: $13.00
---
Item: Oyster Po Boy
Score: 0.48535526
Description: Fried oysters with lettuce tomato pickles and remoulade on french bread
Price: $15.50
---
Item: Stuffed Bell Peppers
Score: 0.48238596
Description: Roasted bell peppers filled with rice vegetables herbs and melted cheese
Price: $13.75
---
Item: Grilled Salmon Fillet
Score: 0.47120357
Description: Wild-caught Atlantic salmon grilled with lemon butter and fresh herbs served with seasonal vegetables
Price: $24.50
```

So, you can change the query, and you will get different results. This is the basic concept: whatever input we provide to the embedding model, it converts it into vectors, and we get the search results along with their similarity scores.

Last, we will show how this works in the UI. We will discuss this properly later. Stay with us!

Note: We will attach the repository URL here, where you can access all the code. Stay tuned!

We learned how to set up a vector database and search from it. You can try this with your own dataset and play around with it. I hope you now understand how to create a vector database.

Below, I am adding an image so you can visualize your data, see how points are connected to their neighbouring points, and explore them in the Collection tab. There are visualization tabs available there as well.

![](/images/namaste-ai/img-6-data-view.png)

Now, you have some homework! Use some datasets and store them in Qdrant DB. Create a use case, such as searching for products using AI. If you use a huge dataset, you will see how the search works and how data points are stored.

Here is the GitHub URL for the code used during the tutorial: **[GitHub Code](https://github.com/akshaymarch7/rag-pipeline)**

Here is the GitHub URL for the code used while creating these notes: **[GitHub URL](https://github.com/ashumsd7/Qdrant-vector-db-embedding-rag-pipeline)**

**Homework**

Now, your homework is to add 500 quotes to the Qdrant DB and fetch motivational quotes and other types of quotes using the vector database, the way we did in this episode.

Okay, that's all for this episode of practical implementation with Qdrant DB. We will meet again in the next chapter.

Take care of your health. Bye-bye! And remember, never disrespect your parents.
