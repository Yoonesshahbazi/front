import { useEffect } from 'react';
import { attachBlurClickFocus } from '../utils/blurClickFocus';

/** Clears sticky focus rings after mouse/touch clicks on buttons and links. */
export default function BlurClickFocus() {
  useEffect(() => attachBlurClickFocus(document), []);
  return null;
}
