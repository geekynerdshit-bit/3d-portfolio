# Harshit Johri - 3D Portfolio Website

This repository contains the source code for my personal 3D portfolio built with React, TypeScript, Three.js, React Three Fiber, and GSAP. It includes animated page sections, a custom 3D character scene, custom cursor interactions, and smooth transitions designed for a modern portfolio experience.

The portfolio highlights my experience as a Full Stack Engineer specializing in robust enterprise Generative AI platforms, Agentic Workflows (LangChain, AutoGen), and scalable Backend solutions (Node.js).

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [License](#license)

## Features

- **Responsive One-Page Layout**: Smooth scroll interactions and dynamic layouts.
- **3D Character Scene**: Immersive rendering powered by React Three Fiber and Three.js.
- **GSAP Animations**: Advanced timeline animations, ScrollSmoother, and text splitting for interactive storytelling.
- **Custom Cursor & Hover Interactions**: Engaging micro-interactions and scroll-driven visual effects.
- **AI & Automation Showcase**: Details my skillset in building LangChain pipelines, RAG/CRAG systems, and AI Guardrails.

## Tech Stack

### Core
- React 18
- TypeScript
- Vite

### Animation and 3D
- GSAP + `@gsap/react`
- Three.js
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing`

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm 9+ (or compatible)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/geekynerdshit-bit/3d-portfolio.git
   cd 3d-portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the local development server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (typically `http://localhost:5173`).

## Available Scripts

- `npm run dev`  
  Starts Vite dev server and exposes host for local network testing.

- `npm run build`  
  Type-checks and builds a production-ready bundle.

- `npm run preview`  
  Serves the production build locally for verification.

- `npm run lint`  
  Runs ESLint checks across the project.

## Deployment

1. Create a production build:
   ```bash
   npm run build
   ```
2. Deploy the generated `dist/` folder to your hosting provider (e.g., Vercel, Netlify, or Cloudflare Pages).

## License

This project is open source and available under the [MIT License](LICENSE).
