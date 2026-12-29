---
title: "VeriLoop – Adaptive Agentic RAG Gateway"
order: 16
description: "Standalone adaptive RAG, NLI hallucination auditor, and self-correcting LangGraph gateway (FastAPI, Milvus, YugabyteDB, Redis, Langfuse, ELK, Angular)."
image: "/images/projects/veriloop.webp"
github: "https://github.com/Kennny7/veriloop"
tags: ["Python","FastAPI","LangGraph","RAG","NLI","Milvus","YugabyteDB"]
featured: false
fetchGithubData: true
stars: 0
forks: 0
language: "Python"
updatedAt: "2026-12-29T07:04:53Z"
createdAt: "2026-12-18T06:54:15Z"
---

## Overview

Part of the ESV Stack (Service #3): sits between LLM apps and databases to tune retrieval dynamically, verify factual claims via NLI, and self-correct rejected drafts.

### Key Features
- Adaptive retrieval tuning vector thresholds, top-K, and dense+BM25 weights by query complexity
- Read-only Text-to-SQL routing validated against metadata catalogs for aggregate queries
- Sentence-level NLI & citation auditor that strips unsupported claims or refuses safely
- Stateful LangGraph System 2 self-correction loop persisting learned query patterns
