import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import ImmersiveHeader from '../src/components/ImmersiveHeader';
import ImmersiveHero from '../src/components/ImmersiveHero';

// Reuse the actual components to avoid a different first fold before React loads.
process.stdout.write(renderToStaticMarkup(<MemoryRouter><ImmersiveHeader /><ImmersiveHero /></MemoryRouter>));
