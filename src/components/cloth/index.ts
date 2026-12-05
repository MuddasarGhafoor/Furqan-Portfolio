/*
 * Cloth: cards and pieces that move like fabric.
 *
 *   ClothCard     a card that bends, ripples, tilts and settles like cloth (CSS 3D strips)
 *   ClothBanner   the hero's printed banner, a real cloth simulation in WebGL (three.js)
 *   HangingTag    a small fabric tag on a thread, for page headers
 *   useIsClothCopy  true inside a cloth card's bent copies (render a still version there)
 */

export { ClothCard, useIsClothCopy } from "./cloth-card";
export { ClothBanner, type BannerPrint } from "./cloth-banner";
export { HangingTag } from "./hanging-tag";
