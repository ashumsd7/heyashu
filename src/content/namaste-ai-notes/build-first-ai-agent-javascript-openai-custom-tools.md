---
featureAsBlog: true
title: build-first-ai-agent-javascript-openai-custom-tools
name: Build Your First AI Agent with JavaScript, OpenAI & Custom Tools
episodeTitle: Introduction to AI Agents
episode: 1
seasonNumber: 5
publishedOn: 12-17-2026
updatedOn: 12-17-2026
thumbnail: /images/namaste-ai/thumb.png
author: Ashutosh Anand Tiwari
tags: "#AIAgents #AIEngineering #OpenAI #JavaScript"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
resourceVideoLink: ""
---
### What is an AI Agent?

An AI agent is a program that uses a model to choose its next step toward a goal.

Each result helps the model decide whether to take another step, ask the user a question, or stop.

The application sets the limits on what the agent can do.

There is no definite definition of an AI agent, but it is just code. In natural language, we can say that we want to achieve a goal using a program that makes decisions based on previous results.

Like in real life, a travel agent books tickets.

Suppose you say, "Please book a ticket from Place A to Place B." This involves so many tasks and multiple intelligent actions. That's what an AI agent does.

An **AI agent** is **a smart computer helper that can finish a goal on its own, step by step**. You give it a goal, and it picks the right actions, uses apps or tools, checks the results, and keeps going until the job is done.

As we make an agent, the terminology is: **Intelligence + Actions**.

For example, when we say, `Find a time when our whole team can meet`, solving this request requires multiple actions and steps, such as:

* How many members are in my team?
* Check the calendars of all team members.
* Find out which time slots people are available for.
* Decide on a day or tell the user, "These people are available on this day, but two members are not. Do you want me to check the next day?"

So, if you think about it, this is a way of attempting to solve a problem.

Sometimes, a human comes into the loop, and sometimes, a human is not involved in the loop.

When humans are in the loop, that is called **HITL (Human-in-the-Loop)**. If humans are not included, it is called an **Autonomous Agent**!

But now the question is, can we adopt a workflow here? What is a workflow?

#### **Workflow**

**A workflow follows a strict, pre-set checklist of rules, while an AI agent thinks for itself to figure out how to reach a goal.**

A workflow is like following a strict recipe or a train on a fixed track. It moves from Step A to Step B to Step C, and it cannot change its path on its own.

**How it works:** "If *this* happens, do *that*." Every possible path is planned in advance by a human.

**Example:** You fill out a contact form on a website → your details are automatically saved to a spreadsheet → you immediately get a standard "Thank you!" email.

**Best for:** Predictable, repetitive tasks where the rules never change.

 

![](/images/namaste-ai/img-1-s5.png)

**AI Agent (The Smart Assistant)**

An AI agent is like hiring a capable human assistant. Instead of giving them a rigid, step-by-step checklist, you give them a **goal** and a set of tools, and they figure out the steps on their own.

* **How it works:** It observes the situation, makes a plan, uses tools (like searching the web or checking a calendar), checks its own work, and adapts if something goes wrong.

**Example:** You tell the agent, "Plan a weekend trip to Jaipur under ₹15,000." It checks train and flight prices, compares hotel reviews, adjusts the dates if prices are too high, and builds an itinerary without you telling it every single click to make.

**Best for:** Messy, complex, or unpredictable tasks that require judgment and problem-solving.

Now, I think you understand what an agent is and how intelligence and actions are used in an agent!

Each company has its own AI agent. For example, ChatGPT has **Operator**, and Meta has **Muse**. These are agents, and they are different from AI assistants like ChatGPT, which mostly answer questions. An agent does more than just answer questions. It can perform tasks using tools, actions, and workflows.

#### LLM Limitations

What can a language model verify using only the text you send?

An LLM is all about Generative AI, but an AI agent is the sum of these capabilities.

An LLM has no live information unless we provide it through some other means. LLMs don't have access to our private information or the ability to act on it until RAG or other integrations are enabled.

For example, an LLM can write an email, but it cannot send the email on its own. So, LLMs have certain limitations.

### **What Is an Action?**

An action in an app is an operation the application performs on the agent's behalf.

An **action** in an AI agent is **a real step the AI takes to get a job done, not just talking or writing text**. It uses a tool or app to change something or get new information—like sending an email, booking a meeting, or canceling an order.

Reading availability is also an action. Sending an email is an action, too.

But the question is: **How are actions performed?**

The answer is: By using tools.

#### What Is a Tool?

A tool is a capability the application lets the model request. A JavaScript function can provide that capability.

Intelligence comes from the LLM, and actions are performed using tools. This is all theory. Once we do the practical work, things will become clearer, and more ideas will come to mind.

Suppose we need to order a pizza. The LLM can read the menu, but it cannot generate or get the menu on its own. We can provide a `GetMenu()` function, which is called a tool. Getting the menu is an action.

Now, let's work on the code.

Name a folder `ai-agents`, open it in VS Code, and open the terminal. Run:

```
npm init -y
```

Create a `README.md` file and an empty `public` folder.

Also, create a file named `ask.js`, where we will write our queries. You will get the repository link below in this chapter, so relax!

Now, we will use OpenAI to do the task. Let's install the OpenAI package:

```
npm i openai
```

And then:

```
npm i dotenv
```

This is my updated `ask.js`.

```jsx
import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const config = {
    model: "gpt-6-luna",
    instructions: `You are a helpful menu assistant for Namaste Eats. 
    Greet first, Answer customer questions using only the provided Menu 
    Items list. Convert pricePaise to Indian Rupees (₹, where 100 paise = ₹1), 
    keep answers concise,
    and if an item is not in the menu, clearly say it is not available.`,
};
const question = " What is the Cost of Paneer  Roll at Namaste Eats";

const response = await client.responses.create({
    ...config,
    input: question,
});

console.log(response.output_text);
//Which Namaste Eats location or menu do you mean? 
//The Paneer Roll price can vary by location.
```

Your personal questions cannot be answered by an LLM alone. For example, the menu could be for your restaurant and may not be available to the LLM.

So, you need to perform an action to get this information, like fetching the menu. This is possible only with a tool.

What are tools? Tools are just functions. So, let's create a tool.

As you can see above, I commented that it was asking, "Which Namaste Asts location or menu do you mean?" So, we need to provide our own tool for the agent to act on.

Now, we create `menu.js`.

I added this in `menu.js`.

```jsx
//menu.js
export function getMenu() {
    console.log("Fetching menu items...");

    return [
        { id: 1, name: "Paneer Roll", pricePaise: 12000 },
        { id: 2, name: "Veg Kathi Roll", pricePaise: 9000 },
        { id: 3, name: "Chicken Tikka Roll", pricePaise: 15000 },
        { id: 4, name: "Masala Dosa", pricePaise: 11000 },
        { id: 5, name: "Samosa (2 pcs)", pricePaise: 4000 },
        { id: 6, name: "Chole Bhature", pricePaise: 14000 },
        { id: 7, name: "Pav Bhaji", pricePaise: 13000 },
        { id: 8, name: "Paneer Butter Masala", pricePaise: 22000 },
        { id: 9, name: "Veg Biryani", pricePaise: 18000 },
        { id: 10, name: "Masala Chai", pricePaise: 3000 },
    ];
}

 
```

Now, I pass the `menu.js` details in my question as well.

Now, my `ask.js` looks like this.

```jsx
const menuItems = await getMenu()

const question = " What is the Cost of Paneer  Roll at Namaste Eats" + "\n\n Menu Items " + JSON.stringify(menuItems)
```

When I run `ask.js`, do you know what I get?

Earlier, I was getting...

```jsx
//Which Namaste Eats location or menu do you mean? 
//The Paneer Roll price can vary by location.
```

Now i get

```jsx
Fetching menu items...
The Paneer Roll costs ₹120.
```

So, this is the magic! Now, it's kind of an agent, but not a fully-fledged agent. It fetches some information and then answers. The LLM now has some knowledge.

What can you do next?

**Homework:** Call a real API, get the data, and then ask an LLM to answer. That would be great!

Okay, let's go ahead. To check the current example, check out the attached GitHub code below.

**The Problem**

But here is one issue. This is like an agent, but it's not smart enough yet.

Currently, when I say "Hello", it fetches the menu. Even when I ask questions like "Who are you?", it fetches the menu. This is not right.

Intelligence is there in the form of knowledge, but we need it to be more intelligent so that when we ask about a paneer roll or samosa, only then should it fetch the menu.

How can we make it intelligent?

We handle this issue using tools. We will learn when we should use a tool and when we should not use one.

For different use cases, we need different kinds of tools. We will learn about them here.

For example, when asking about the temperature of a city, an LLM cannot answer accurately on its own. It needs a tool call or function call to get this information. We will learn about this in the next chapter.

Thanks for being here, and that's all for this episode!

Take care of your health, and we will come back in the next chapter. Stay strong, keep learning, and never disrespect your parents.

Bye-bye!

 Here is the GitHub URL for the code used during the tutorial: [GitHub Code](https://github.com/akshaymarch7/ai-agents)

Here is the GitHub URL for the code used while creating these notes: [GitHub URL](https://github.com/ashumsd7/ai-agents-heyashu)
