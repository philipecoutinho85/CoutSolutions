import { renderToStaticMarkup } from 'react-dom/server';
import ImmersiveExperience from '../src/components/experience/ImmersiveExperience';
process.stdout.write(renderToStaticMarkup(<ImmersiveExperience onProject={() => {}} />));
