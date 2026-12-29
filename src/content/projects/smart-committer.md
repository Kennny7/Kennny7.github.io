---
title: "Smart Committer – AI Git Automation"
order: 24
description: "AI-powered Git commit automation CLI (`smc`), hook engine, and FastAPI microservice supporting Ollama, llama.cpp, vLLM, LM Studio, and OpenAI /v1 endpoints with secret scanning."
image: "/images/projects/smart-committer.webp"
github: "https://github.com/Kennny7/smart-committer"
tags: ["Python","FastAPI","Ollama","Git Hooks","CLI","Security"]
featured: false
fetchGithubData: true
stars: 0
forks: 0
language: "Python"
updatedAt: "2026-12-18T08:32:47Z"
createdAt: "2026-11-07T17:03:37Z"
---

## Overview

Published on PyPI — generates complete conventional commit messages in parallel using local-first or OpenAI-compatible LLMs while guarding against leaked secrets.

### Key Features
- Dual backend auto-detection for native Ollama and OpenAI-compatible `/v1` APIs
- True parallel generation with `<think>`/`<thought>` tag stripping
- Built-in secret scanner blocking API keys, tokens, private keys, and DB URLs
- Installable via PyPI (`uv tool install smart-committer`), Winget, Scoop, or Chocolatey
