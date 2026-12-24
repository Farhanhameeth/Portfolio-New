---
title: Two details that calm down an AI interface
description: Streaming text that doesn't stutter and a mic button that looks like it's listening, and the few numbers that make each one work.
date: 2026-12-24
tags:
  - react
  - ui
  - ai
draft: false
---

AI features have an odd problem. The clever part can work perfectly and the screen can still feel broken, because text jerks onto the page or a microphone gives no sign that it heard you.

I've been building [Craft UI](/projects/craft-ui), a small React component library, and two of its components are my attempt at fixing exactly that. You can [try both live](/components).

## Text that arrives in bursts

Models don't send text at a steady rate. You get nothing, then forty characters, then nothing again. Print it as it lands and the page stutters.

[Stream text](/components#stream-text) puts a small buffer in between. Each frame, it works out how fast to go:

```ts
const backlog = full.length - position;
const rate = Math.max(speed, backlog * 1.6); // characters per second
```

When little is waiting, it reads at a relaxed 55 characters a second. When a big chunk lands, the backlog raises the rate, so it catches up without a visible jump.

The other half is what it *doesn't* show. It only reveals whole words. Half a word is noise, and your eye trips on it.

## A microphone that looks like it's listening

Plenty of voice buttons bounce at random. People notice, even if they can't say why: the movement doesn't match their voice.

The [mic button](/components#mic-button) uses real loudness, with two small tricks.

**It rises fast and falls slowly.** The level jumps up in about 35 milliseconds and takes about 170 to come back down, like the needle on an old audio meter. Without that, the bars flicker.

**The bars are a history.** The middle bar shows your voice now. Its neighbours show it 70 milliseconds ago, and the outer pair 140. A word starts in the centre and travels outward, so you see your own voice pass through.

> Motion should tell you something. If it can't, it's decoration.

## Try them

Every component on the [Craft UI page](/components) is live and comes with the code to use it. I built the library with AI assistance.

Have a go, and [tell me](/contact) which one feels off.
