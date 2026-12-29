---
title: "Chronos Surveillance OS"
order: 28
description: "Zero-cloud distributed smart city surveillance OS (formerly AWS Smart City Surveillance) ingesting RTSP/mobile/webcam streams via Redpanda/Kafka with optical-flow threat radar, 3D MediaPipe morphometry, Qdrant, and local LLMs."
image: "/images/projects/chronos-surveillance-os.webp"
github: "https://github.com/Kennny7/chronos-surveillance-os"
tags: ["Python","Kafka/Redpanda","Qdrant","MediaPipe","Local LLM","Microservices"]
featured: false
fetchGithubData: true
stars: 0
forks: 0
language: "Python"
updatedAt: "2026-11-11T10:32:26Z"
createdAt: "2025-01-13T16:29:13Z"
---

## Overview

Autonomous, cyber-tactical smart city surveillance and spatial threat reconnaissance platform running 100% on open-source microservices with zero proprietary cloud dependencies.

### Key Features
- Universal multi-camera ingestion (RTSP/ONVIF CCTV, webcams, smartphone MJPEG streams) over Redpanda/Kafka
- Spatial-temporal threat radar detecting loitering, crowd surges, and perimeter breaches via optical flow
- 468-point 3D facial morphometry reconstruction (.OBJ export) matched via Qdrant vector search
- Agentic threat ontology backed by local OpenAI-compatible LLMs and a HITL mission control HUD
