# TechSpear Landing

Premium marketing site for TechSpear — an AI-first engineering company. The centerpiece is a cinematic, fully interactive 3D hero section: a floating laptop that connects to a particle-node cloud through animated data streams, rendered in one coordinated Three.js scene with GSAP-orchestrated choreography.

## Version

**v1.0.0** — Initial release (July 2026)

- Complete premium hero redesign: full-bleed React Three Fiber scene (custom GLSL aurora background, floating dust, procedural laptop with animated code screen and instanced backlit keyboard, particle-node cloud with traveling edge pulses)
- Hover-driven cloud connection sequence: uplink beam with flowing energy dashes, GPU-computed data packets, "AI processing" core flare, and a return signal
- Cinematic GSAP entrance timeline (masked line reveals, staggered words, animated gradient keywords) and ScrollTrigger-scrubbed scroll-out (camera pull-back, cloud dissolve, text fade)
- Camera rig with damped mouse parallax; magnetic/ripple/sheen CTA buttons
- Light/dark theme-aware scene colors, `prefers-reduced-motion` fallback, lazy-loaded 3D chunk, mobile layout

### Tech stack (installed versions)

| Package | Version |
| --- | --- |
| react / react-dom | 19.2.7 |
| react-router-dom | 7.18.1 |
| three | 0.185.1 |
| @react-three/fiber | 9.6.1 |
| @react-three/drei | 10.7.7 |
| @react-three/postprocessing | 3.0.4 |
| three-stdlib | 2.36.1 |
| gsap (+ ScrollTrigger) | 3.15.0 |
| vite | 8.1.5 |
| @vitejs/plugin-react | 6.0.3 |
| oxlint | 1.74.0 |

Node.js 22.x recommended.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Project structure

```
src/
├── components/
│   ├── Hero/                  # 3D hero section (see below)
│   │   ├── index.jsx          # Orchestrator: layout, hover state, timelines
│   │   ├── HeroText.jsx       # Headline with animated gradient keywords
│   │   ├── HeroButtons.jsx    # Magnetic / ripple / sheen CTAs
│   │   ├── HeroScene.jsx      # Canvas, postprocessing, responsive anchoring
│   │   ├── HeroCamera.jsx     # Entrance dolly, mouse parallax, scroll pull-back
│   │   ├── HeroBackground.jsx # Aurora + grid GLSL backdrop
│   │   ├── FloatingParticles.jsx
│   │   ├── Computer.jsx       # Procedural laptop (shader screen, instanced keys)
│   │   ├── Cloud.jsx          # Node network + volumetric halo
│   │   ├── ConnectionLines.jsx# Data beams + GPU bezier packets
│   │   ├── HeroLighting.jsx   # Lightformer environment (no network fetch)
│   │   ├── HeroTimeline.js    # GSAP entrance + scroll timelines, shared fx store
│   │   └── shaders.js         # All GLSL
│   └── ...                    # Nav, Footer, GlassPanel, forms, etc.
├── pages/                     # Home, About, Services, Technologies, Careers, Contact
├── context/                   # Theme (light/dark)
└── hooks/
```

## Development notes

- **R3F v9 uniforms**: the `uniforms` prop is copied onto the material — mutate uniform values through a material ref in `useFrame`, never through the memoized object.
- **GLSL edits**: three.js does not recompile a mounted ShaderMaterial on HMR; do a full browser refresh after editing `shaders.js`.
