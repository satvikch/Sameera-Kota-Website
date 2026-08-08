import React from 'react';

/**
 * Ambient clinical wash — a whisper of botanical-teal and brass anchored at two
 * page corners, fading inward so content zones stay clean. Self-contained (pure
 * CSS gradients, no external images), pointer-events none, hidden in print.
 *
 * Replaces the former "Petal Wash" — hotlinked watercolour-flower photos, which
 * read as spa/beauty rather than surgery and depended on a third-party CDN.
 */
export const PetalWash: React.FC = () => (
  <div
    className="petal-wash pointer-events-none fixed inset-0 overflow-hidden"
    aria-hidden="true"
    style={{ zIndex: 0 }}
  >
    <div
      className="absolute -top-[18%] -right-[10%] w-[50vw] max-w-[760px] aspect-square"
      style={{ background: 'radial-gradient(circle at 70% 30%, rgba(43,111,87,0.06), transparent 68%)' }}
    />
    <div
      className="absolute -bottom-[22%] -left-[12%] w-[46vw] max-w-[700px] aspect-square"
      style={{ background: 'radial-gradient(circle at 40% 60%, rgba(169,133,90,0.05), transparent 70%)' }}
    />
  </div>
);
