---
featureAsBlog: true
title: build-first-ai-agent-function-calling-web-search-javascript
name: Build Your First AI Agent with Function Calling and Web Search in JavaScript
episodeTitle: Function Calling and Tool Calling
episode: 2
seasonNumber: 5
publishedOn: 12-23-2026
updatedOn: 12-23-2026
thumbnail: /images/namaste-ai/thumb-img2.png
author: Ashutosh Anand Tiwari
tags: "#AI #AINotes  #LLM"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
---
Now, let's explore more about tools and how an LLM intelligently calls a tool.

Let's go! This is a continuation of the last chapter. If you haven't seen it, you can scroll down to get the GitHub URL or just go to the last chapter.

So, here we will check how an LLM intelligently calls a tool and performs an action. In the last example, we saw that it was fetching the menu every time, even when we just said "Hi". We don't want it to fetch the menu when we say "Hi". It should only call the tool when required.

So, talking about tools, an LLM itself provides a native way to call tools. If we go to the OpenAI Developer Docs, we will find an example. Now, let's write the code for that.

So, let's first understand:

**LLM ⇒ Tool ⇒ LLM Answers**

Why are tools required? The LLM should understand when to call which tool. If the user asks about the menu, only then should it fetch the menu. If not, it should answer generically without calling the `getMenu` tool.

I mean, the LLM should understand whether a tool should be called or not.

According to the definition:

**Tool calling** (also called function calling) **lets a large language model ask your application to run external functions or APIs so it can fetch live data or take real-world actions instead of relying only on static training text**. Crucially, the model usually doesn't execute the code itself—it outputs a structured request (often JSON) with a tool name and arguments, and your app runs it.

What types of tools can there be?

1. Function Calling
2. Web Search
3. Remote MCP Server
4. Skills
5. Shell Command Running
6. Computer Use
7. Video Understanding
8. Image Generation
9. File Search

There can be many kinds of tools.

Different companies provide different ways to call tools using different languages and methods.

**How Does the Model Know Which Tool It Needs to Call?**

Now, suppose `getMenu` is the tool name that we will use for the LLM. The LLM can call it intelligently.

But how does the LLM know that `getMenu` is related to menu information and that it is the tool for fetching the menu?

So, with each tool, we provide some more information:

1. **Name:** `getMenu` identifies the function our application can run.
2. **Description:** "Read the current menu and prices at Namaste Eats." This helps the model decide when to call the tool.
3. **JSON Schema:** The parameters describe the inputs. Here, the valid argument object is `{}`.

We created a file by copying the same content from `ask.js`.

Now, we have a simple tool like this. This is the menu tool. You can go to the OpenAI Developer Docs, look for the function calling example, and check the same thing. However, we have edited it to match our previous example about the restaurant.

```jsx
 
const menuTools = 
  {
    type: "function",
    name: "getMenu",
    description: "Get current menu for Namaste Dev Restaurant.",
    parameters: {
      type: "object",
      required: [],
      additionalProperties: false,
    },
    strict: true,
  }
```

Now, I will call the LLM, and there I will pass my tool.

So, the LLM will decide whether it needs to call a tool or not!

This is the updated `ask-tool.js` file. We have written the entire file with the tool implementation.

Let me explain how it works. When I ask, "What is the price of XYZ dish?", it tries to get the information from the tool.

See below. In the code, we are asking, "What is the cost of Namaste Eats?"

```jsx
import dotenv from "dotenv";
import OpenAI from "openai";
import { getMenu } from "./menu.js";

dotenv.config({ path: new URL("../.env", import.meta.url) });

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const config = {
    model: "gpt-6-luna",
    instructions: `You are a helpful menu assistant 
    for Namaste Eats. Greet first, Answer customer
     questions using only the provided Menu Items list.
      Convert pricePaise to
       Indian Rupees (₹, where 100 paise = ₹1),
        keep answers concise, and if an 
        item is not in the menu, clearly say it is not available.`,
};

const menuTools = {
    type: "function",
    name: "getMenu",
    description: "Get current menu for Namaste Dev Restaurant.",
    parameters: {
        type: "object",
        required: [],
        properties :{},
        additionalProperties: false,
    },
    strict: true,
}

const question = "What is the cost of Namaste Eats " 
const input = [
    { role: "user", content: question }

]

const firstLLMCall = await client.responses.create({
    ...config,
    input,
    tools: [menuTools],
    parallel_tool_calls: false
});
console.log(firstLLMCall );
```

When we run the JS file, we get an empty output (`""`) because this information is configured in the tool, but the LLM cannot access it directly.

Since the question is related to the tool, the LLM intelligently tries to get the answer using the tool. The tool sends us `""`. See below.

When you scroll up through the output, you will also see the function call, which is actually the tool call.

```jsx
  user: null,
  metadata: {},
  output_text: ''
  
  {
      arguments: '{}',
      call_id: 'call_feac179305234d98bee1c467722b3316',
      id: 'fc_08c89a7e8d30bfb9006b2b6d10de0487d0832855b03cf472e7',
      name: 'getMenu',
      status: 'completed',
      type: 'function_call'
    }
```

When you run this file, you will understand it better.

Now, let's change the question to "Hello" in the same example.

The output text is different this time. Here is the output when I enter "Hello" and run the file.

You can play around with it after copying the entire file.

```jsx
  user: null,
  metadata: {},
  output_text: 'Namaste! Welcome to Namaste Eats. How can I help you today?'
```

So, will you handle it?

See here how our LLM is able to tell whether to call a tool or not. You can say that the tool is required for this question or not.

So, our responsibility is to check whether the answer is available through the tool. If it is, then pass `getMenu` to the LLM; otherwise, just print the output text.

Below is the updated code.

```jsx
const firstLLMCall = await client.responses.create({
    ...config,
    input,
    tools: [menuTools],
    parallel_tool_calls: false
});
console.log("Calling first call " );

const call = firstLLMCall.output.find((o)=> o.type=== "function_call")

if(!call){

    console.log("first LLM call is w/o tool Success",firstLLMCall.output_text)
}
else{

    console.log("Tool Required: Going for second call")

    const menu= await getMenu()

    input.push(...firstLLMCall.output)

    input.push({
        type:"function_call_output",
        call_id: call.call_id,
        output: JSON.stringify(menu)
    })

}

const finalCall = await client.responses.create({
    ...config,
    input,
    
});
console.log("finalCall is ",finalCall );

 
```

So, if there is a function call, then execute it; otherwise, just respond directly.

Below, I have pasted an image related to this. It is not directly related to the example above, but you can see how the `if-else` condition works.

**Call ID / Tool Call ID / Function Call ID**

A **`call_id`** (also called a `tool_call_id` in some AI APIs) is a **unique tracking number assigned to a specific function call** requested by an AI model.

**Why is it needed?**

When an AI needs extra information (like checking the weather or searching a database), it pauses and sends a request to your code to run a function. Because an AI can ask to run multiple functions at the same time, the `call_id` acts like a receipt or order number, so your code can match the right answer back to the exact question the AI asked.

When my question was this:

```jsx
Calling first call
Tool Required: Going for second call
Fetching menu items...
finalCall is  Hello! Namaste Eats itself isn’t a menu item, 
so it has no listed price. Which dish would you like the price for?
```

Now ehn I changed the question Hello

```jsx
const question = "Hello" 
PS D:\ai-agents\public> node ask-tool.js
◇ injected env (3) from ..\.env
Calling first call 
first LLM call is w/o tool Success Hello! How can I help you with the Namaste Eats menu?Hello! How can I help you with the Namaste Eats menu?
```

Did you get it? See how intelligently the LLM solves our question without us writing any extra code. This was our first agent!

The rest, let's check in the image below.

 

![](/images/namaste-ai/img-2tool.png)

#### **Web Search Tool**

As we are playing with the GPT model and using an LLM to get answers, let's ask something that is happening right now and for which the model has no answer.

Later, we will update our code with web search, and then we will see how the web search tool helps the LLM get live answers.

Got it?

In the same example above, I am asking: "Who won the One Day Series match between India and Sri Lanka in December 2026?"

```jsx
const question = "who won OneDay Series match India vs Srilanka in Dec 2026 " 
Calling first call  The India–Sri Lanka ODI series in December 2026 hasn’t happened yet, so there’s no winner to report.
first LLM call is w/o tool Success The India–Sri Lanka ODI series in December 2026 hasn’t happened yet, so there’s no winner to report.
```

No let me add Web search tool 

```jsx
const firstLLMCall = await client.responses.create({
    ...config,
    input,
    // tools: [menuTools],
    tools: [
        {type: "web_search"}
    ],
    parallel_tool_calls: false
});
console.log("Calling first call " ,firstLLMCall.output_text);
```

and i got answer like this

```jsx
PS D:\ai-agents\public> node ask-tool.js
◇ injected env (3) from ..\.env
Calling first call  **India won the three-match ODI series 2–1**, 
beating Sri Lanka in the deciding match by 9 wickets on **December 19, 2026**. 
(icc-cricket.com)
first LLM call is w/o tool Success **India won the three-match ODI series 2–1**, beating Sri Lanka in the deciding match by 9 wickets on **December 19, 2026**. (icc-cricket.com)
```

So, this is the web search tool call with grounding, as you can see from the link in the above response.

I hope you have done your homework. As we are currently fetching the menu details using a JSON file, we are planning to fetch them from an API instead of using hardcoded data. If you haven't visited the last chapter, please visit it and complete that first.

So, that's all for this chapter. In the next chapter, we will learn more things. We will come back with more topics.

Until then, keep learning and take care. Never disrespect your parents. Bye-bye!\
\
Here is the GitHub URL for the code used during the tutorial: [GitHub Code](https://github.com/akshaymarch7/ai-agents)

Here is the GitHub URL for the code used while creating these notes: [GitHub URL](https://github.com/ashumsd7/ai-agents-heyashu)
