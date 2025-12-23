# JoseOne MVP

Modern, AI-powered SEO agency website built with Next.js 14, Tailwind CSS, and Vercel AI SDK.

## Features

- ⚡ **Next.js 14 App Router** - Server components, streaming, and optimized performance.
- 🎨 **Shadcn/ui & Tailwind** - Beautiful, accessible, and responsive components.
- 🤖 **AI Chatbot** - Integrated with Google Gemini for real-time SEO Q&A.
- 📊 **Instant SEO Audit** - Simulated audit tool with score visualization.
- 📝 **Multi-step Contact Form** - Interactive wizard for lead qualification.
- 🌓 **Dark Mode** - Fully supported across all pages.
- 🎭 **Framer Motion** - Smooth animations and transitions.

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd joseone-mvp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Copy `.env.example` to `.env.local` and add your keys:
   ```bash
   cp .env.example .env.local
   ```
   *Required:* `GOOGLE_GENERATIVE_AI_API_KEY` for the chatbot.

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1. Push your code to GitHub/GitLab.
2. Import the project into Vercel.
3. Add the `GOOGLE_GENERATIVE_AI_API_KEY` in the Vercel dashboard settings.
4. Deploy!

## Structure

- `/app` - Pages and routes (App Router).
- `/components` - React components organized by type (ui, sections, layout).
- `/lib` - Utilities and helper functions.
- `/hooks` - Custom React hooks.

## License

[MIT](LICENSE)
