# Privacy Policy — NexForge IA
**Nexora Labs LLC · Version 1.0 · Effective: January 1, 2026**

---

## Overview

Nexora Labs LLC ("we", "us", "our") is committed to protecting your privacy.
This Privacy Policy explains how NexForge IA handles data.

**Core principle: NexForge IA is designed to run 100% offline. We do not collect,
transmit, or store your data on external servers.**

---

## Data We Do NOT Collect

When running NexForge IA locally, we do NOT collect:

- Your conversations or chat history
- Files you upload for analysis
- Your AI prompts or model outputs
- Your IP address, device identifiers, or usage analytics
- Personal identification information of any kind

---

## Data Stored Locally

NexForge IA stores the following **exclusively on your local machine**:

| Data | Location | Purpose |
|------|----------|---------|
| Chat history | ChromaDB (local) | Conversation memory |
| Uploaded files | `/uploads/` (local) | RAG document analysis |
| User preferences | Browser localStorage | Settings persistence |
| Model files | Ollama directory | AI inference |

You have full control over this data and can delete it at any time.

---

## Third-Party Services

NexForge IA in its default configuration does NOT connect to:

- OpenAI, Anthropic, Google, or any cloud AI provider
- Analytics platforms (Google Analytics, Mixpanel, etc.)
- Advertising networks
- Any external API

**Exception:** If you choose to enable optional integrations (Discord bot, etc.),
those services have their own privacy policies which you should review.

---

## Ollama & Local Models

AI inference is performed entirely by [Ollama](https://ollama.ai), which runs
locally on your hardware. No prompts or outputs are sent to Ollama's servers.

---

## Your Rights

You have the right to:

- **Access** — View all data stored locally at any time
- **Delete** — Remove all local data by clearing the ChromaDB directory and uploads
- **Portability** — Export your conversation history in JSON format
- **Control** — Disable memory or RAG features in Settings

---

## Children's Privacy

NexForge IA is not directed at individuals under the age of 13. We do not
knowingly collect data from children.

---

## Changes to This Policy

We may update this Privacy Policy. Changes will be reflected in the version
date above. Continued use of the Software constitutes acceptance of the updated policy.

---

## Contact

**Nexora Labs LLC**
Email: privacy@nexoralabs.dev
Web: https://nexoralabs.dev
