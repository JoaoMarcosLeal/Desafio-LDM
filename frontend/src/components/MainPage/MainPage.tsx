import Container from "react-bootstrap/Container";
import NavBar from "../NavBar/NavBar";
import { useState } from "react";
import type { BoardGame } from "../../Types/BoardGame";
import GameList from "../GameList/GameList";

export default function MainPage() {
  const [gameBoard, setGameBoard] = useState<Array<BoardGame>>([]);

  return (
    <Container fluid className="p-0">
      <NavBar></NavBar>
      <GameList games={gameBoard}></GameList>
    </Container>
  );
}
