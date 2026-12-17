# TrustCheck – Website Scam & Risk Analyzer

TrustCheck is a modern web security utility that helps users evaluate the trustworthiness of any website. It performs technical, reputational, and behavioral checks to generate a comprehensive Trust Score (0–100).

## 🚀 Features

- **Automated Risk Scoring**: 0–100 score based on multiple security factors.
- **Domain Intelligence**: WHOIS age check and expiration detection.
- **Security Validation**: SSL/HTTPS certificate verification.
- **Threat Detection**: Blacklist lookup (mocked in MVP).
- **Heuristic Analysis**: Detection of typosquatting and suspicious URL patterns.
- **Premium UI**: Glassmorphism design with fluid animations and responsive layout.

## 🛠 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, TypeScript, Prisma ORM.
- **Database**: PostgreSQL (Store scan history).
- **API**: Modular service architecture for security checks.

## 📂 Project Structure

```bash
/client   # Next.js frontend
/server   # Express backend
/prisma   # Database schema
/docs     # Documentation
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL database

### Installation

1. **Clone the repository**
2. **Setup the Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env # Add your DATABASE_URL
   npx prisma generate
   npm run dev
   ```
3. **Setup the Frontend**
   ```bash
   cd client
   npm install
   npm run dev
   ```

### Environment Variables

#### Server (`server/.env`)
- `PORT`: Server port (default 5001)
- `DATABASE_URL`: PostgreSQL connection string

## 🧮 Trust Score Algorithm

We start with a base score of 100 and subtract points based on:
- Domain age < 30 days (-30)
- Domain age < 180 days (-15)
- No SSL (-20)
- Blacklisted (-50)
- Suspicious pattern (-10)
- IP-based URL (-15)

## 🛡 Security Disclaimer

TrustCheck provides automated assessments based on technical signals. It does not guarantee that a site is safe or dangerous. Users should always exercise their own judgment.
