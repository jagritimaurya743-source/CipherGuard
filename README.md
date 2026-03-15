# CipherGuard - Cybersecurity Suite

CipherGuard is an enterprise-grade cybersecurity monitoring and threat intelligence platform. It features a real-time network dashboard, an AI-powered phishing URL scanner, and advanced authentication labs.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & ShadCN UI
- **AI**: Genkit with Google Gemini 2.5 Flash
- **Backend**: Firebase (Authentication & Firestore)

## How to Push to GitHub

To host this code on your own GitHub account, follow these steps:

1. **Create a new repository** on [GitHub](https://github.com/new). Do not initialize it with a README or license.
2. **Initialize git** in this directory:
   ```bash
   git init
   ```
3. **Add all files**:
   ```bash
   git add .
   ```
4. **Create an initial commit**:
   ```bash
   git commit -m "Initial commit of CipherGuard Suite"
   ```
5. **Add your remote repository**:
   *(Replace `<your-repository-url>` with the URL from GitHub)*
   ```bash
   git remote add origin <your-repository-url>
   ```
6. **Push the code**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

## Development

Run the development server:
```bash
npm run dev
```
