---
title: A subconscious model for working with AI
date: 2026-12-02
---

Over the past 5 weeks at Recurse Center, I have gone back-and-forth with AI tools (or “robots”). Sometimes loving them, sometimes hating them. Previously, at work, I was using AI 100% to move more efficiently on everything I was working on. But at Recurse, I have challenged myself to not use AI tools when possible to encourage my learning. Over time, I’ve slowly developed a subconscious system for when and why I use AI tools depending on the *type* of work I am doing.

Many people recommend working with AI like you are pairing, where you are the “driver” and the AI is the “expert” who is a great programmer but knows none of the logic. I’ve extended these roles into different situations where either myself or the AI is the:

- Learner - Doing the heavy thinking to understand what is being built.
- Guide - Generating the code and guiding through the work.
- Designer - Explaining what should be built, but not how.
- Expert - Determining how and what should be built. Has the final say and holds vital logic.

The below table is an attempt to visualize this subconscious system…

| **Type of work** | **Use AI?** | **Details on use** | **My role** | **AI’s role** | **Alternative resources** |
| --- | --- | --- | --- | --- | --- |
| Writing the core logic of an application | ❌ | Try as hard ad possible to not use AI tools in the initial write. Especially if there are core cases and test cases, these are best written by hand. AI can be used for reviewing the work or finding other edge cases. | Expert | - | Guides, blog posts on a similar problem, research papers. |
| Practicing programming | ❌ | This is the big one. If I am trying to improve my Python or SQL skills, I cannot use AI. Coding may go slower, but struggling the hard way is | Learner | - | Documentation, guides. |
| Learning a new framework | ⚠️ | During RC, I’ve learned Kafka & Flink, I’ve used AI to “kick me off” | Learner | Guide | Documentation, guides. |
| Trying a new programming language | ⚠️ | Get me off the ground. Environment setup, helping me start my first program. | Learner | Guide | Programming language “Hello World”. |
| Writing a README | ⚠️ | AI is great to get a README started, but the full doc needs to be throughly vetted my a human so it is understandable for other human and AI readers. By all means, use AI to get over a writers block, but do not hand it the logic of you project. | Expert | Guide | |
| Writing test cases | ✅ | This might be a hot take, but I am a big proponent of using AI for test cases. For me, it is the logic that is tested that is most important. That could be written in a markdown file, then fed to an AI tool. Using AI is a great way to speed up testing code or ensures there is code coverage. | Expert | Guide | |
| Developing a UI for a backend | ✅ | Fully vibe-coded. Javascript / HTML / CSS are great tools, however at this point in my career, I do not need to know how to write this by scratch. If I’m writing a front end, it was definitely vibe-coded. It is important for me to understand Javascript to see how data is passed and displayed to the front-end, but I’m okay with handing the heavy duty work to the AI in this case. | Designer | Expert | |
| Setting up CI/CD | ✅ | I am not yet an expert in deployment flows, but they have been essential for ensuring continuous development of a project. I will gladly hand over the work to an AI to get a simple deployment flow set up for me. | Designer | Expert | |

There are definitely more use cases with varying levels of AI use, but I think this is a good start.

This mental model is what’s working for me now, but I’m sure in a few years (even months), this might change. We may go back to writing all code by hand or I might not every type a line of code again… time will tell.
