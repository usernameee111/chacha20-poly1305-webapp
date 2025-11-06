# CryptoViz - Advanced Encryption Algorithm Visualization

A modern, interactive documentation and visualization website for cryptographic algorithms, featuring 3D animations, step-by-step demonstrations, and live encryption tools.

## 🚀 Features

- **Interactive Home Page**: Scroll-driven algorithm explanations with animated 3D visualizations
- **Live Encryption Lab**: Real-time encryption/decryption with step-by-step mode
- **Manim Visualizations**: High-quality mathematical animations explaining algorithm internals
- **3D Visualizations**: Beautiful Three.js scenes showing cryptographic operations
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **3D Graphics**: Three.js with react-three-fiber
- **Animations**: Framer Motion & GSAP
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## 📦 Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project
cd cryptoviz

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎨 Design System

The project uses a carefully crafted design system with:
- **Primary Color**: Electric Teal (#00ffff)
- **Secondary Color**: Deep Purple (#9945ff)
- **Background**: Dark navy with gradient overlays
- **Typography**: Inter for UI, JetBrains Mono for code
- **Animations**: Smooth transitions with glow effects

All design tokens are defined in `src/index.css` and `tailwind.config.ts`.

## 📄 Pages

### Home (`/`)
- Hero section with project introduction
- Scroll-driven algorithm explanation
- Team member cards
- Interactive 3D visualizations

### Encryption Lab (`/encrypt`)
- Live encryption/decryption tool
- Support for ChaCha20-Poly1305, AES-GCM
- Step-by-step mode
- 3D visualization of operations
- Output analysis and download

### Visualizations (`/visualize`)
- Manim animation gallery
- Detailed algorithm explanations
- Downloadable scripts and videos
- Technical specifications

## 🔒 Security Notice

This is an educational demonstration tool. **Do not use for production encryption.** All cryptographic operations are performed client-side for learning purposes only.

## 🧪 Manim Integration

To regenerate Manim visualizations:

```bash
# Install Manim
pip install manim

# Render a scene
manim -pql scene.py SceneName

# High quality render
manim -pqh scene.py SceneName --format=mp4
```

Manim scenes should be placed in `/manim-scenes/` directory.

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Performance

- Lazy loading for images and 3D scenes
- Optimized bundle size with code splitting
- Compressed WebM videos with MP4 fallback
- Target: Lighthouse performance >= 80

## 🤝 Contributing

This is an academic research project. For questions or contributions, please contact the research team.

## 👥 Team

- **Prof. Ahmad Hassan** - Research Supervisor
- **Sarah Chen** - Lead Developer
- **Michael Rodriguez** - Algorithm Designer
- **Aisha Patel** - Visualization Engineer

## 📚 References

- [Three.js Documentation](https://threejs.org/docs/)
- [Manim Community](https://docs.manim.community/)
- [ChaCha20-Poly1305 RFC](https://tools.ietf.org/html/rfc8439)
- [AES-GCM Specification](https://csrc.nist.gov/publications/detail/sp/800-38d/final)

## 📄 License

This project is for educational purposes only.

---

Built with ❤️ by the CryptoViz Research Team
