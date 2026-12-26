---
title: A download manager that never sits idle
description: How Downstream, my new Mac app, keeps every connection busy, and what it does when a server drops the line or swaps the file halfway through.
date: 2026-12-26
tags:
  - swift
  - macos
  - networking
cover: /images/blog/downstream.webp
draft: false
---

Windows users have had download managers for years: small apps that sit beside the browser, catch the video you're watching and fetch it faster than the browser would. I wanted one that felt at home on a Mac.

So I made [Downstream](/projects/downstream). It's free, open source, and [ready to download](https://github.com/Farhanhameeth/DownStream/releases/latest).

## Splitting a file is the easy part

Most servers will send you any slice of a file if you ask. So the obvious way to go faster is to cut the file into equal parts and give each one its own connection.

The trouble starts near the end. Connections never run at the same speed, so the quick ones finish and sit there while one slow part crawls home.

Downstream doesn't let them rest. When a connection finishes, it finds the largest part still in progress and takes over half of what's left:

```swift
let middle = segments[big].pos + segments[big].remaining / 2
segments.append(Segment(start: middle, pos: middle, end: segments[big].end))
segments[big].end = middle - 1
```

The original connection doesn't notice. It simply reaches its new end sooner. Parts smaller than about a megabyte are left alone, because opening a connection for them costs more than it saves.

You can watch this happen. The progress bar fills in several places at once, one for each connection.

## Servers don't behave

The happy path took far less thought than everything around it. To test it, I used a small server that misbehaves on purpose:

- **It hangs up mid-file.** Downstream carries on from the last byte it saved.
- **It refuses extra connections.** Downstream takes the hint and uses fewer.
- **It changes the file halfway through.** This is the nasty one. Join the two halves and you get a file that looks finished and is quietly broken. Downstream compares the file's fingerprint on every request, and starts again if it changes.

> A download that fails loudly is annoying. One that succeeds with the wrong contents is worse.

## Nothing else to install

The first version asked people to install two command-line tools before streaming video would work. That's a fair request to a developer and an unfair one to everybody else.

Now one is built into the app, trimmed down to about 7 MB, and the other sets itself up the first time you open it.

## What it won't do

It doesn't touch copy-protected video, and it can't save a live stream until it ends. Please only download what you have the right to keep.

## Try it

[Get Downstream](https://github.com/Farhanhameeth/DownStream/releases/latest) for macOS 14 or later. It isn't notarized by Apple yet, so the first time you open it, you'll need to allow it in **System Settings > Privacy & Security**. The browser extension works in Chrome, Edge, Brave and Arc.

Downstream is free. If it saves you some time, you can [support it here](/support).

If a download breaks, [tell me](/contact). Awkward servers are my favourite kind of bug report.
