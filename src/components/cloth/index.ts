/*
 * Cloth: cards and pieces that move like fabric.
 *
 *   ClothCard     a card that bends in 3D like a soft material: pillow, paper, hanging tag or flag
 *   ClothBanner   the hero's printed banner, a real cloth simulation in WebGL (three.js)
 *   HangingTag    a small fabric tag on a thread, for page headers
 *   useIsClothCopy  true inside a cloth card's tiles (render a still version there)
 */

export { ClothCard, type Material, useIsClothCopy } from "./cloth-card";
export { ClothBanner, type BannerPrint } from "./cloth-banner";
export { HangingTag } from "./hanging-tag";
