---
featureAsBlog: true
title: javascript-execution-context-call-stack-explained
name: JavaScript Execution Context and Call Stack Explained
episodeTitle: "How JS works? "
episode: 1
seasonNumber: 1
publishedOn: 12-15-2026
updatedOn: 12-15-2026
thumbnail: /images/namaste-javascript/thum-1js.png
author: Ashutosh Anand Tiwari
tags: "#JavaScript #NamasteJS #JSNotes"
profilePic: /images/blogs/pfp2.png
followLink: https://www.instagram.com/javascripterrr
description: Demo chapter for Namaste JavaScript Notes — structured digital
  notes covering Execution Context, Call Stack, Hoisting, Closures, and the
  Event Loop.
---
Everything in JavaScript happens in **the Execution Context**.

Long story short, everything in JS happens in the execution context.

It has two components:

(i) Memory

(ii) Code

1. First, it allocates memory to variables and functions.
2. Then, it executes the synchronous part of the code through the Call Stack.
3. It puts the asynchronous tasks in the appropriate queues.

An execution context is a whole *environment* in which a function executes. It also contains the variable scope (and the scope chain, including variables in closures), function arguments, the value of the `this` object, etc.

It has two parts:

1. **Memory:** All variables and functions are stored here (Variable Environment).
2. **Code:** This is where the code runs (Thread of Execution).

 

![](/images/namaste-javascript/img-1-js.png)

**JS is a single-threaded, synchronous language.**

What happens when a JS file is executed?

**Ans:**

It starts with the execution context.

1. Memory Creation Phase
2. Code Execution Phase

In the Memory Creation Phase, it stores variables with a default value.

```
var n = 2;

// It stores n as undefined in the first phase.
```

Now, the Code Execution Phase begins.

It runs the code line by line.

Now, `n` will have `2` as its value, replacing `undefined`.

For every new function call, a brand-new execution context is created.

That will have memory and code components.

All variables and functions will go through the Memory Creation Phase and Code Execution Phase.

```
functionName(n); // Here, n is an argument.

functionName(num) { // Here, num is a parameter.

}
```

After every function execution, the Call Stack / Execution Context gets popped off.

An execution context is also called a Function Execution Context.

### Call Stacks

Also, the JavaScript engine uses a **Call Stack** to manage[ execution contexts:](https://www.javascripttutorial.net/javascript-execution-context/)

* Global Execution Context
* Function Execution Contexts

The Call Stack works based on the LIFO principle, i.e., Last In, First Out.

 

![](/images/namaste-javascript/img-2js.png)

**The Call Stack Maintains the Order of Execution Contexts**

This kind of stack is also known as an **execution stack, program stack, control stack, run-time stack, or machine stack**, and is often shortened to just "the stack".

These are the last few points for this chapter. We will discuss other things in the next chapter.

If you are loving these notes, please star the repo!

Share them with your friends.

Take care of your health. Bye-bye!
