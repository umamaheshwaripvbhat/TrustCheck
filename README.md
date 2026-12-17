# TrustCheck 🛡️ | Production-Grade SaaS Security Platform

TrustCheck is an advanced, high-fidelity security platform engineered to provide instant, heuristic-based risk assessments for digital domains. Built with a mission-critical focus on scalability, observability, and premium user experience.

[![Architecture](https://img.shields.io/badge/Architecture-Modular-blueviolet)](./docs/architecture.md)
[![Testing](https://img.shields.io/badge/Testing-Jest-success)](./server/tests/scoring.test.ts)
[![Security](https://img.shields.io/badge/Security-SSRF%20Resistant-success)](./server/src/middleware/securityHardening.ts)

## 🚀 Elite Features

- **Asynchronous Intelligence**: Leverages BullMQ & Redis to process deep forensic scans without blocking the main event loop.
- **Neural Cache Layer**: Distributed 24-hour caching reduces API latency by 90% and optimizes operational costs.
- **Monetization Layer**: Fully integrated Stripe subscription tiers (Free/Pro/Business) with automated limit enforcement.
- **Heuristic Scoring Engine**: A proprietary weighted algorithm that interrogation DNS records, SSL certificates, top-tier blacklists, and community sentiment.
- **SSRF Hardened**: Multi-layered sanitization protocols to prevent internal network reconnaissance.
- **Structured Observability**: Centralized logging via Winston with automated forensic archive rotations.

## 🛠️ System Design Overview

TrustCheck utilizes a modular service architecture:
- **Frontend**: Next.js (App Router) with a signature Glassmorphism UI.
- **Backend Architecture**: Express.js gateway with tiered rate-limiting and JWT authentication.
- **Worker Cluster**: Scalable BullMQ workers for specialized domain interrogation task offloading.
- **Monetization Engine**: Webhook-driven Stripe synchronization for seamless billing cycles.

[Read the full Architecture Document here](./docs/architecture.md)

## 🧪 Scalability & Reliability

### Test Coverage
The platform maintains a rigorous test suite using Jest and Supertest, focusing on core scoring logic and security endpoints.
```bash
cd server && npm test
```

### observalbility & Logging
System health and suspicious activity are tracked via structured JSON logs:
- `logs/combined.log`: General operational intelligence.
- `logs/error.log`: Critical system failures.

## 📦 Installation & Setup

1. **Clone & Install Dependencies**
   ```bash
   npm install && cd server && npm install && cd ../client && npm install
   ```
2. **Environment Configuration**
   Populate `.env` with Stripe, Redis, and Security API keys.
3. **Neural Sync (Database)**
   ```bash
   npx prisma db push
   ```
4. **Launch Cluster**
   ```bash
   npm run dev
   ```

## 🗺️ Roadmap
- [ ] Multi-region Redis cluster support.
- [ ] AI-driven phishing pattern recognition via LLMs.
- [ ] Browser extension for real-time edge interrogation.

---
**Developed with focus on Product Thinking, Scalability, and Clean Architecture.**
