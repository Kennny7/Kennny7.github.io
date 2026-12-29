---
title: "SysMaint – System Maintenance Microservice"
order: 23
description: "Cross-platform Windows/Linux system diagnostics, security scanning, repair, and backup toolkit with FastAPI microservice, Textual/Rich TUI, CLI, and desktop GUI."
image: "/images/projects/sysmaint.webp"
github: "https://github.com/Kennny7/sysmaint"
tags: ["Python","FastAPI","Textual","Rich CLI","Windows","Linux","Security"]
featured: false
fetchGithubData: true
stars: 0
forks: 0
language: "Python"
updatedAt: "2026-12-18T10:46:07Z"
createdAt: "2026-08-22T15:02:05Z"
---

## Overview

Modular maintenance and recovery microservice wrapping chkdsk, fsck, DISM, SFC, systemctl, ClamAV, and YARA behind a unified REST API, terminal UI, and desktop client.

### Key Features
- FastAPI + Uvicorn microservice (`sysmaint serve`) alongside Rich CLI and Textual TUI
- Unifies Windows (DISM, SFC, chkdsk) and Linux (fsck, systemctl) repair tooling
- Integrates ClamAV and YARA security scanning plus backup/restore workflows
