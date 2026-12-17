# TrustCheck Production Architecture

TrustCheck is architected as a production-grade SaaS security platform, emphasizing scalability, observability, and modularity.

## System Overview

```mermaid
graph TD
    User((User)) --> Client[Next.js Frontend]
    Client --> API[Express Gateway]
    
    subgraph "Core Services"
        API --> Auth[JWT Auth Service]
        API --> Billing[Stripe Subscription Service]
        API --> Interregator[Forensic Interrogator]
    end
    
    subgraph "Data & Acceleration"
        Interregator --> Cache[(Redis Neural Cache)]
        Interregator --> Queue{{BullMQ Job Queue}}
        Queue --> Worker[Interrogation Worker]
        Worker --> DB[(SQLite / Prisma DB)]
    end
    
    subgraph "External Interrogation"
        Worker --> WHOIS[WHOIS API]
        Worker --> SSL[SSL Verifier]
        Worker --> SB[Google Safe Browsing]
    end
    
    API --> Logger[[Winston Structured Logger]]
```

## Architectural Layers

### 1. Frontend Layer (Next.js)
- **Framework**: React with Next.js App Router.
- **State Management**: React Hooks & Persistence in LocalStorage (Themes/Auth).
- **Styling**: Vanilla CSS with Tailwind-inspired semantic tokens (Glassmorphism).

### 2. API Gateway Layer (Express)
- **Security Hardening**: Helmet middleware, CORS restrictions, and SSRF prevention.
- **Rate Limiting**: Tier-based rate limits (Free vs Pro).
- **Monetization**: Integrated Stripe Webhooks and Session orchestration.

### 3. Service & Worker Layer (Modular)
- **Asynchronous Processing**: Heavy forensic scans are offloaded to BullMQ/Redis.
- **Neural Cache**: 24-hour TTL caching for domain results to reduce latency and API costs.
- **Scoring Engine**: Weighted heuristic algorithm for trust evaluation.

### 4. Persistence Layer (SQLite + Prisma)
- **Prisma ORM**: Type-safe database operations.
- **Schema**: Supports Users, Scans, Scam Reports, Watchlists, and Subscriptions.

## Security Considerations
- **SSRF Prevention**: Strict validation of target URLs and internal IP blacklisting.
- **Input Sanitization**: Validator.js integrated into the scan pipeline.
- **Credential Safety**: Bcrypt hashing for password storage and JWT for session integrity.

## Scaling Roadmap
- **Horizontal Scaling**: Workers can be scaled independently of the API gateway.
- **Cache Strategy**: Distributed Redis cluster support for global low-latency interrogation.
- **Database Migration**: Easy transition to PostgreSQL for high-concurrency enterprise workloads.
