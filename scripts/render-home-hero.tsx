import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import ImmersiveHeader from '../src/components/ImmersiveHeader';
import ImmersiveHero from '../src/components/ImmersiveHero';

// Reuse the actual components to avoid a different first fold before React loads.
const markup = renderToStaticMarkup(<MemoryRouter><ImmersiveHeader /><ImmersiveHero /></MemoryRouter>);

// Static HTML cannot know the request query string. Hash-only same-page links keep it intact
// if a visitor clicks before React replaces the pre-rendered opening.
const staticMarkup = markup.replace(/href="\/#(home|services|about|content|contact)"/g, 'href="#$1"');
process.stdout.write(staticMarkup);
