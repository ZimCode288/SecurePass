# SecurePass - Project Specification

## 🚀 Overview
SecurePass is a modern, enterprise-grade password generator and encrypted vault. It allows users to generate strong, customizable passwords and store them securely in a local-first, AES-encrypted vault protected by a master password.

## 🛠 Tech Stack
- **Framework**: React 18 (Vite + TS)
- **Styling**: Vanilla CSS (Professional-Functional / Stripe-style)
- **Icons**: Lucide React
- **Cryptography**: AES Encryption (via CryptoJS or similar)
- **Testing**: Vitest + React Testing Library + Playwright

## 🎨 Design System
- **Theme**: High-contrast dark mode.
- **Tokens**:
  - Background: `#09090b`
  - Primary: `#ffffff` (Solid)
  - Secondary: `#27272a` (Muted)
  - Border: `#27272a`
  - Typography: Inter/Sans-serif (System defaults)
- **Aesthetics**: Clean, snappy, minimal glassmorphism, focus on information density and usability.

## 📋 Feature Roadmap (CRUD Audit)
- [x] **Setup**: Master password initialization.
- [x] **Authentication**: Master password login/session.
- [x] **Generator**: Highly customizable password generation (length, symbols, numbers, upper/lower).
- [x] **Vault (CRUD)**:
  - [x] **Create**: Add new login entries.
  - [x] **Read**: List, search, and decrypt (view/copy) entries.
  - [x] **Update**: Edit existing entries.
  - [x] **Delete**: Remove entries with confirmation.
- [ ] **Security**: 
  - [x] AES-256 Encryption for local storage.
  - [ ] Auto-lock after inactivity (Planned).
- [ ] **Testing**:
  - [ ] Unit tests for crypto and generator.
  - [ ] Integration tests for vault CRUD.
  - [ ] E2E tests for the full flow (Playwright).

## 🚀 Deployment & Clean Push
- **GitHub**: ZimCode288
- **Exclusions**: `node_modules`, `dist`, `tests`, `*.test.ts`, `.openclaw`.
