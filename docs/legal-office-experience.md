# Legal office editorial image and section motion

The existing right hero slot now contains one responsive WebP photograph of a senior partner's office. The corridor, continuous camera simulation, audio and playback controls are no longer rendered. No video is used. The first entrance lasts 3.8 seconds; subsequent movement is subtle pointer-driven image parallax and a separate light reflection.

Original artwork generated with the built-in image-generation tool: premium contemporary private partner office, dark walnut desk and library, natural stone, leather chairs, panoramic city view at twilight, architectural editorial photography, realistic perspective and material texture; no people, text, legal symbols or futuristic styling. Generated source: 1024 × 1536. Assets: `public/images/legal-partner-office-640.webp` and `public/images/legal-partner-office-1024.webp`.

The hero keeps its original dimensions, margins and mobile behavior. Below 1024px its image is not mounted or downloaded. Reduced motion disables the entrance and parallax.

`initializeLegalPageMotion` observes headings and independent content surfaces below the first fold. Each enters once with a short fade and offset, with restrained stagger on desktop. Mobile uses a smaller offset and shorter duration. Content starts readable; no JS leaves everything visible. Completed animations are discarded, observers unobserve finished targets, tab hiding and reduced-motion changes cancel running animations, and route unmount cleans up. Text, typography, CTAs and SEO are unchanged.
