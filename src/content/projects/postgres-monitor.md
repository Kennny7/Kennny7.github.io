---
title: "PostgreSQL Function Performance Monitor"
order: 7
description: "Modular PostgreSQL monitoring tool that safely executes functions in rolled-back transactions to detect bottlenecks, hangs, and contention with automated alerts."
image: "/images/projects/postgres-monitor.png"
github: "https://github.com/Kennny7/PostgreSQL-Function-Performance-Monitor"
tags: ["PostgreSQL","Python","Monitoring","Automation","Reporting"]
featured: false
fetchGithubData: true
stars: 1
forks: 0
language: "Python"
updatedAt: "2026-04-23T05:20:24Z"
createdAt: "2025-12-02T05:20:52Z"
---

## Overview

Analyzes PostgreSQL functions, procedures, and views for performance regressions and infinite loops without modifying production database state.

### Key Features
- Safe transactional execution with guaranteed rollback on every test
- Automatic timeout cancellation for long-running functions (>10 min)
- Configurable parallel testing engine with load control
- Generates CSV, Excel, and HTML performance reports with email alerts
