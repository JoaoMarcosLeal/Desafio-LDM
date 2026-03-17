import "./index.scss";

import type { BoardGame } from "../../Types/BoardGame";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import GameCard from "../GameCard/GameCard";

export default function MovieList({ games }: { games: Array<BoardGame> }) {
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
