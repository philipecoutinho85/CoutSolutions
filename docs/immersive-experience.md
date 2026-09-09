# CoutSolutions immersive institutional experience

Base: production commit `88583fafc58668b2229e2a054ba881d3d52af151` on `main`.

## Scope

Eight environments replace only the homepage narrative: Arrival, Why We Exist, The Cout System, Cases, Intelligence Layer, The Growth Engine, Borderless and The Next Experience.

The existing React/Vite stack, package versions, backend contact contract, assets, editorial routes and anonymized case documentation remain in place. Legacy homepage hash links are mapped to the new environments. The current production fixes for contact and conceptual case styling are retained in the source history.

The new experience includes same-page PT/EN switching, native scroll and pinned rooms, pointer response, a native WebGL scene renderer loaded near its environment, a reusable textured Earth renderer, three accessible full-screen case explorers, layer and pipeline interaction, optional motion, keyboard navigation, focus restoration and mobile compositions.

The automotive study is explicitly independent and conceptual. The two anonymized cases use the existing documented delivery scope. The growth engine is labeled strategic vision. Connections depict markets and originate in Brazil. No clients, commercial results or hiring metrics have been added.

## Validation

- Production build and TypeScript lint.
- Existing 12 contact/geography tests pass. SMTP is mocked; no message was sent during verification.
- Browser review at desktop 1363 px, mobile viewports of 390 and 320 px, and tablet 768 px (iframe content viewport is narrower by its scrollbar).
- Eight primary environments and no document-level horizontal overflow in the inspected widths.
- Automotive, lead intelligence and recruitment exploration, visible close controls, Escape, focus/scroll restoration and same-page PT/EN switching.
- Contact UI translated, close control visible, background interactivity restored after close. Delivery logic preserved.
- Reduced-motion CSS and preference listener reviewed; manual pause exercised in browser.
- Browser lacks WebGL. The complete compatibility presentation was inspected, including textured Earth, glass layers and data core. GPU-rendered frames could not be visually verified in this environment. Native EGL/GLES validation libraries are also unavailable.
- Application-origin console reviewed; unrelated browser-extension errors are excluded from application findings.

## Performance and compatibility

The scene renderer is code-split and starts near its environment. It caps drawing resolution and frame rate, and stops when offscreen, paused or the document is hidden. Earth textures load progressively. Browsers without WebGL draw a single lit texture sphere and retain the geographic network; no continuous CPU globe renderer runs. CSS effects pause offscreen and the user can pause the scene. Existing imagery is reused without a new asset dependency.

The rendering environment and browser shape the visual complexity. Browser tests exercised the compatibility path; no production FPS or conversion claims are made.

## Main implementation files

- `src/pages/Home.tsx`
- `src/components/experience/{ImmersiveExperience,CaseExplorer,Globe,SpatialScene}.tsx`
- `src/content/experience/{copy,contactTranslations}.ts`
- `src/styles/immersive-experience.css`
- `src/lib/{experienceLanguage.ts,spatialRenderer.js,earthFallback.js,earthGlobe.js,earthGeometry.js}`
- `src/components/{Layout,LeadCapture,CookieBanner}.tsx`
- `scripts/{generate-homepage-static.mjs,render-immersive-experience.tsx}`
- `vite.config.ts` allows the internal preview hostname without changing production hosting.

Publishing continues through the existing GitHub main branch and its Vercel integration. No separate hosting project is created.
