---
title: "EvalGrid – LLM Evaluation & Telemetry Engine"
order: 19
description: "Automated offline and online LLM evaluation, benchmarking, A/B testing, TTFT/cost telemetry, and drift detection service (FastAPI, TimescaleDB, Langfuse, Prometheus, Grafana)."
image: "/images/projects/evalgrid.webp"
github: "https://github.com/Kennny7/evalgrid"
tags: ["Python","FastAPI","LLMOps","TimescaleDB","Prometheus","Grafana","vLLM"]
featured: false
fetchGithubData: true
stars: 0
forks: 0
language: "Python"
updatedAt: "2026-12-28T11:15:33Z"
createdAt: "2026-12-18T06:52:26Z"
---

## Overview

Part of the ESV Stack (Service #4): quality control and regression testing layer evaluating prompt/model accuracy, faithfulness, latency, token cost, and live production drift.

### Key Features
- Offline regression benchmarks and side-by-side A/B model comparison before rollout
- Asynchronous online scoring of live traffic with zero added user latency
- Tracks TTFT, total generation latency, JSON schema compliance, cost, and drift alerts
- Integrates TimescaleDB, PgBouncer, Redis Streams, Prometheus, Grafana, Langfuse, and ELK
