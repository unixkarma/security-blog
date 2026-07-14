---
title: "Box Name — Difficulty"
date: "YYYY-MM-DD"
box: "BoxName"
platform: "Hack The Box"
difficulty: "Easy"        # Easy | Medium | Hard | Insane
os: "Linux"               # Linux | Windows
tags: ["web", "privesc"]
summary: "One-line hook: what makes this box interesting, in your own words."
status: "retired"         # MUST be retired/released before publishing
draft: true               # remove this line (or set false) to publish
---

> Files prefixed with `_` and any post with `draft: true` are hidden from the
> site. Copy this file to `content/writeups/<box-name>.md`, fill it in, remove
> the `draft` flag, and it goes live on the next build.

## Recon

Start with the port scan and note what's actually worth chasing.

```bash
nmap -sC -sV -oN nmap/initial 10.10.10.10
```

## Enumeration

What did you find on each service? Screenshots go in `public/img/<box>/` and are
referenced like `![alt](/img/<box>/thing.png)`.

## Foothold

The vulnerability, why it exists, and how you turned it into a shell.

```bash
# the exploit / request that got you in
```

## Privilege escalation

The path from low-priv user to root/SYSTEM.

## Root

Proof and a one-line recap of the chain: `entry → user → root`.

## Defender's note

How would you have prevented this if it were your app? (Optional but worth it —
it's what separates a writeup from a walkthrough.)
