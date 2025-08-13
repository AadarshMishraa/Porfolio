# Aadarsh Mishra – Developer Portfolio

A showcase of my work in full-stack development, machine learning, and interactive 3D web experiences.

## Tech Stack

- React + Vite (TypeScript)
- Tailwind CSS & shadcn-ui
- Three.js / @react-three/* for WebGL scenes
- Framer Motion for animations

## Getting Started

```bash
# clone & install
git clone https://github.com/<your-user>/portfolio.git
cd portfolio
npm install

# start dev server on http://localhost:5173
npm run dev
```

## Available Scripts

| Command            | Purpose                          |
| ------------------ | -------------------------------- |
| `npm run dev`      | Launch local dev server (HMR)    |
| `npm run build`    | Production bundle to `dist/`     |
| `npm run preview`  | Serve the bundled output locally |
| `npm run lint`     | Run ESLint                       |

## Deploying to Vercel

1. Push the code to GitHub.
2. Sign in to <https://vercel.com/new> and import the repo.
3. Ensure the build settings are:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** – Vercel will handle the rest. Future pushes redeploy automatically.

## License

This project is released under the MIT License.
