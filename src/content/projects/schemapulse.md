---
title: "SchemaPulse – AI Database Control Plane"
order: 18
description: "AI database exploration, Postgres/pgvector health control plane, RLS multi-tenant isolation, DDL validation, and sqlglot read-only SQL sandbox."
image: "/images/projects/schemapulse.webp"
github: "https://github.com/Kennny7/schemapulse"
tags: ["Python","FastAPI","PostgreSQL","pgvector","sqlglot","LangGraph","Angular"]
featured: false
fetchGithubData: true
stars: 0
forks: 0
language: "Python"
updatedAt: "2026-12-28T11:19:30Z"
createdAt: "2026-12-18T06:53:38Z"
---

## Overview

Part of the ESV Stack (Service #2): discovers live database schemas, translates cryptic legacy names into plain English, tunes Postgres/pgvector, and sandboxes every AI-generated SQL query.

### Key Features
- Semantic catalog mapping cryptic legacy schemas into readable business metadata
- Read-only SQL sandboxing powered by sqlglot AST validation
- Multi-tenant Row-Level Security (RLS) enforcement and zero-downtime DDL checks
- Zero-Docker local SQLite fallback alongside full Postgres/YugabyteDB/Milvus Docker Compose stack
