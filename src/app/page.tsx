"use client";

import { useState } from "react";

import { Button } from "./components/Button";
import { CardBackImage, CardImage } from "./components/CardImage";

import {
  calculateHandScore,
  determineGameResult,
  playerHits,
  playerStands,
  setupGame,
} from "./game";

export default function Page() {
  const [state, setState] = useState(setupGame());

  return (
    <div className="p-4">
      <div>
        <p>There are {state.cardDeck.length} cards left in deck</p>

        <div className="flex gap-2 mb-4">
          <Button onClick={() => setState(playerHits)} disabled={state.turn === "dealer_turn"}>
            Hit
          </Button>
          <Button onClick={() => setState(playerStands)} disabled={state.turn === "dealer_turn"}>
            Stand
          </Button>
          <Button onClick={() => setState(setupGame())}>Reset</Button>
        </div>
      </div>

      <div className="mb-8">
        <p>Dealer Cards</p>
        {state.turn === "player_turn" && state.dealerHand.length > 0 ? (
          <div className="flex gap-1 flex-wrap">
            <CardBackImage />
            <CardImage {...state.dealerHand[1]} />
          </div>
        ) : (
          <div>
            <div className="flex gap-1 flex-wrap">{state.dealerHand.map(CardImage)}</div>
            <p>Dealer Score {calculateHandScore(state.dealerHand)}</p>
          </div>
        )}
      </div>

      <div className="mb-8">
        <p>Player Cards</p>
        <div className="flex gap-1 flex-wrap">{state.playerHand.map(CardImage)}</div>
        <p>Player Score {calculateHandScore(state.playerHand)}</p>
      </div>

      {state.turn === "dealer_turn" && determineGameResult(state) != "no_result" ? (
        <p>{determineGameResult(state)}</p>
      ) : (
        <p>{state.turn}</p>
      )}
    </div>
  );
}
