/* eslint-disable @next/next/no-img-element */

import { Card, CardRank } from "../types";

export const CardImage = ({ suit, rank }: Card) => {
  const card = rank === CardRank.Ace ? 1 : rank;

  return (
    <img
      suppressHydrationWarning
      key={`${suit}-${card}`}
      alt={`${rank} of ${suit}`}
      src={`/cards/${suit.slice(0, -1)}_${card}.png`}
    />
  );
};

export const CardBackImage = () => <img alt="Back of card" src="/cards/back.png" />;
