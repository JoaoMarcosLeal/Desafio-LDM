import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import type { BoardGame } from "../../Types/BoardGame";
import GameDetailsModal from "../GameDetailsModal/GameDetailsModal";

interface GameCardProps {
  game: BoardGame;
  onRefresh: () => void;
}

function GameCard({ game, onRefresh }: GameCardProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={game.imageUrl}
          alt={game.title}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="h5">{game.title}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            {game.releaseYear} | {game.minPlayers}-{game.maxPlayers} jogadores
          </Card.Subtitle>
          <Card.Text
            className="flex-grow-1 text-truncate"
            style={{
              maxHeight: "3.6em",
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
            }}
          >
            {game.description}
          </Card.Text>
          <div className="mb-2">
            {game.categories.slice(0, 2).map((cat) => (
              <Badge key={cat.id} bg="primary" className="me-1">
                {cat.name}
              </Badge>
            ))}
            {game.categories.length > 2 && <Badge bg="primary">...</Badge>}
          </div>
          <Button
            variant="outline-primary"
            className="mt-auto"
            onClick={() => setShowModal(true)}
          >
            Ver mais
          </Button>
        </Card.Body>
      </Card>

      <GameDetailsModal
        game={game}
        show={showModal}
        onHide={() => setShowModal(false)}
        onRefresh={onRefresh}
      />
    </>
  );
}

export default GameCard;
