// import 'orbital-brutalism' brings the styles, the fonts and the behavior.
import './orbital.css';
import './orbital.js';
/** Say something in a toast. It stays until it is dismissed and never takes focus. */
export const toast = (text, state) => globalThis.OB?.toast(text, state);
