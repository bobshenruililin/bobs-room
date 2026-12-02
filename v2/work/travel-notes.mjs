import {drawTravelMap, loadMap, MAP_DESCRIPTION} from '../../travel.mjs';

const canvas = document.querySelector('.journal-map canvas');
const pins = document.querySelector('.journal-map-pins');
const toggle = document.querySelector('[data-show-pins]');
const status = document.querySelector('[data-map-status]');

loadMap().then(data => {
  drawTravelMap(canvas, data);
  canvas.setAttribute('aria-label', MAP_DESCRIPTION);
  canvas.hidden = false;
  toggle.hidden = false;
}).catch(() => {
  status.textContent = 'The map couldn’t load. The atlas still has the written place list.';
});

toggle.addEventListener('click', () => {
  const show = pins.hidden;
  pins.hidden = !show;
  toggle.setAttribute('aria-pressed', String(show));
  toggle.textContent = show ? 'Hide the two pins' : 'Show Hong Kong and Singapore';
});
