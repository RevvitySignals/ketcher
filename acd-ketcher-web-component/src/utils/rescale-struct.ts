import { Struct } from 'ketcher-core';

/**
 * Normalizes average bond length of the structure to 1.
 *
 * ACD molfiles use pixel-like coordinates (bond length is about 100), so the scale factor
 * is below the range accepted by `Struct.rescale()` since ketcher 3.8 and the structure
 * would be silently left unscaled.
 */
export function rescaleStruct(struct: Struct): void {
  let avg = struct.getAvgBondLength();
  if (avg <= 0) {
    return;
  }
  if (avg < 1e-3) {
    avg = 1;
  }

  struct.scale(1 / avg);
}
