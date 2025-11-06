"use client";

import { useState } from "react";

import { Button } from "./components/Button";
import { CardBackImage, CardImage } from "./components/CardImage";

import { Card, CardDeck, CardRank, CardSuit, GameResult, GameState, Hand } from "./types";

export const newCardDeck = (): CardDeck =>
  Object.values(CardSuit)
    .map((suit) =>
      Object.values(CardRank).map((rank) => ({
        suit,
        rank,
      }))
    )
    .reduce((a, v) => [...a, ...v]);

const shuffle = (deck: CardDeck): CardDeck => {
  return deck.sort(() => Math.random() - 0.5);
};

const takeCard = (deck: CardDeck): { card: Card; remaining: CardDeck } => {
  const card = deck[deck.length - 1];
  const remaining = deck.slice(0, deck.length - 1);
  return { card, remaining };
};

export const setupGame = (): GameState => {
  const cardDeck = shuffle(newCardDeck());
  return {
    playerHand: cardDeck.slice(cardDeck.length - 2, cardDeck.length),
    dealerHand: cardDeck.slice(cardDeck.length - 4, cardDeck.length - 2),
    cardDeck: cardDeck.slice(0, cardDeck.length - 4), // remaining cards after player and dealer have been give theirs
    turn: "player_turn",
  };
};

//Scoring
export const calculateHandScore = (hand: Hand): number => {
  return 0;
};

export const determineGameResult = (state: GameState): GameResult => {
  return "no_result";
};

//Player Actions
export const playerStands = (state: GameState): GameState => {
  return {
    ...state,
    turn: "dealer_turn",
  };
};

export const playerHits = (state: GameState): GameState => {
  const { card, remaining } = takeCard(state.cardDeck);
  return {
    ...state,
    cardDeck: remaining,
    playerHand: [...state.playerHand, card],
  };
};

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
