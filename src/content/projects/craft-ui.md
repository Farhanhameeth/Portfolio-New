---
title: Craft UI
tagline: React components with a sense of touch
summary: A small library of React components where the motion explains what just happened, including a mic button that reacts to your voice and text that streams in at an even pace. Every one is live to try.
year: '2026'
role: Design & front-end
kind: Solo
status: In progress
stack: [React, TypeScript, Next.js, CSS, Web Audio API]
highlights:
  - No runtime dependencies beyond React
  - Free to install and use, under the MIT licence
  - Works in Next.js, Vite and Astro, including server rendering
  - Keyboard support, and it respects reduced-motion settings
  - Themed with CSS variables, so this site and its light mode reuse the same components
mark: UI
cover: /images/projects/craft-ui.webp
color: '#8b7bff'
live: https://farhanhameeth.tech/components/
featured: true
order: 5
---

## The idea

Most component libraries get you a working button. The part that makes an interface feel considered usually comes later, if it comes at all: how a switch moves, what a list does while you drag through it, what the screen says while a model is thinking.

**Craft UI** collects those details as components I can drop into any React project.

[Try them all, with the code to use each one →](/components)

## Built for AI interfaces

Three of them deal with things ordinary UI kits skip:

- **Mic button.** Your voice enters at the middle bar and ripples outward, so it reads as heard rather than random.
- **Thinking state.** Each step rolls the last one away, then the dots gather into a tick with the time taken.
- **Stream text.** Model output arrives in bursts. A small buffer lets words out at an even pace.

## Everyday parts

The rest cover things most apps need, such as a switch, tabs, a menu, search, a slider, loading states and a list you can reorder. Each one has a single idea behind its motion.

## How it's made

- **CSS where possible.** The switch stretches because its two edges have different transition durations. No JavaScript is involved in the motion.
- **One small spring.** The magnetic button and slider share a tiny damped spring that stops running once it settles.
- **Tested** in real browsers.
