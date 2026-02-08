# SecurePass 🛡️

SecurePass is a modern, enterprise-grade password security application built with **React**, **TypeScript**, and **Vite**. It provides a secure, local-first environment for generating strong passwords and storing them in an encrypted vault.

## ✨ Features

- **Master Password Protection**: Your vault is locked behind a master password that never leaves your device.
- **AES-256 Encryption**: All vault entries are encrypted using industry-standard AES-256 before being stored.
- **Customizable Password Generator**: Generate strong passwords with configurable length and character sets.
- **Local-First Storage**: Your data stays on your machine. No cloud, no tracking, total privacy.
- **Professional UI**: Clean, responsive, and high-usability design inspired by modern development tools.
- **Full CRUD Support**: Create, Read, Update, and Delete vault entries with ease.

## 🛠️ Tech Stack

- **Frontend**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS (Modern Design System)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Cryptography**: [CryptoJS](https://cryptojs.gitbook.io/docs/)
- **Testing**: [Vitest](https://vitest.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🧪 Testing

We follow a **Zero-Defect Policy**. All core libraries are covered by unit tests.

Run the test suite:
```bash
npm test
```

## 🔒 Security

SecurePass uses a Master Password to derive a hash for authentication and a key for encryption. 
1. **Authentication**: Master password is hashed using SHA-256 and stored locally.
2. **Encryption**: Data is encrypted using AES-256 with the plain master password as the key.
3. **Privacy**: No data is ever sent to any server.

## 📝 License

Distributed under the MIT License.
