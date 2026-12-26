---
title: Downstream
tagline: A download manager for the Mac
summary: A native macOS download manager with a browser extension that finds the video on the page. It splits files across several connections, resumes after a restart and saves streams as ordinary video files.
year: '2026'
role: Design & development
kind: Solo
status: Shipped
stack: [Swift, SwiftUI, JavaScript, Chrome Extensions, FFmpeg]
highlights:
  - Several connections per file, each taking over work from the slowest
  - Pause, quit and resume where it left off, on servers that support it
  - Saves HLS and DASH streams with a choice of quality
  - Tested against a local server that drops connections and changes files mid-download
  - Free and open source, under the MIT licence
mark: Ds
color: '#1a9eab'
cover: /images/projects/downstream.webp
repo: https://github.com/Farhanhameeth/DownStream
featured: true
order: 5
---

## The idea

Windows has long had download managers that sit beside the browser and catch the video you're watching. I wanted that on the Mac, as a proper native app.

**Downstream** is two parts that work together: a SwiftUI app that does the downloading, and a browser extension that puts a **Download** button on videos.

[Get the latest release →](https://github.com/Farhanhameeth/DownStream/releases/latest)

## Keeping every connection busy

Splitting a file into equal parts is easy, but some parts always finish first and those connections then sit idle. In Downstream, a connection that finishes takes over half of the largest part still in progress. The progress bar shows it happening, with each part filling in its own place.

## When servers misbehave

Most of the work went into what happens when things go wrong:

- **Dropped connections** are retried from the last byte written.
- **Servers that limit connections** get fewer of them, rather than an error.
- **Files that change** halfway through are noticed and started again, so two versions never get mixed.

## Private by design

The app and extension talk over a local port that answers only the extension, so other web pages can't use it. Cookies go back only to the site they came from and are never saved. There's no account and no analytics.

It doesn't support copy-protected video.

## How it's made

- **Native Swift**, with its own HLS and DASH parsers.
- **FFmpeg** is built in and joins streams without re-encoding. **yt-dlp** is set up automatically for sites with their own format.
- **Updates itself** with Sparkle, and installs only updates signed by me.
- **Tested end to end** in real Chrome.
