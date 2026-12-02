import { header } from './components/layout.js';
import { modelDialog } from './components/model-dialog.js';
import { initInteractions } from './engine/interactions.js';
import { initMotionManager } from './engine/motion-manager.js';
import { initHeroOwl } from './scenes/hero-owl.js';
import { initModelViewer } from './scenes/model-viewer.js';
import { hero } from './sections/hero.js';

document.querySelector('#app').innerHTML = `
  ${header()}
  <main id="main">${hero()}</main>
  ${modelDialog()}
  <div id="toast" class="toast" role="status" hidden></div>
`;

initInteractions();
initHeroOwl();
initModelViewer();
initMotionManager();
