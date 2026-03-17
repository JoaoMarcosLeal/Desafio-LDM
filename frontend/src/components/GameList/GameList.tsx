import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import GameCard from "../GameCard/GameCard";
import { useEffect, useState } from "react";
import type { BoardGame } from "../../Types/BoardGame";
import { getAllGames } from "../../service/api.service";

export default function MovieList() {
  const [games, setGames] = useState<Array<BoardGame>>([]);

  useEffect(() => {
    getAllGames()
      .then((data) => {
        setGames(data);
      })
      .catch((err) => {
        console.error("ERRO no carregamento da lista de jogos!", err);
      });
  }, []);

  return (
    <Container fluid className="games">
      <Row className="g-4">
        {games.map((game) => (
          <Col key={game.id} xs={6} sm={4} md={3} lg={2}>
            <GameCard
              title={game.title}
              description={game.description}
              releaseyear={game.releaseyear}
              category={game.category}
              mechanics={game.mechanics}
              id={game.id}
              minPlayers={game.minPlayers}
              maxPlayers={game.maxPlayers}
              playingTime={game.playingTime}
              imageUrl={game.imageUrl}
            />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
