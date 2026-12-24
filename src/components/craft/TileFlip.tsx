import type { ReactNode } from 'react';
import { FlipCard } from 'craft-ui';

/** The gallery tile, turned with Craft UI's own FlipCard. Astro passes both sides in as slots. */
export default function TileFlip({ front, back }: { front?: ReactNode; back?: ReactNode }) {
  return <FlipCard className="tile-flip" front={front} back={back} />;
}
