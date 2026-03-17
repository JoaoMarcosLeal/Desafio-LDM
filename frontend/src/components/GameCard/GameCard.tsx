import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import type { BoardGame } from "../../Types/BoardGame";

function GameCard(boardGame: BoardGame) {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={boardGame.imageUrl} alt={boardGame.title} />
      <Card.Body>
        <Card.Title>{boardGame.title}</Card.Title>
        <Card.Text>{boardGame.description}</Card.Text>
        <Button variant="primary">Ver mais</Button>
      </Card.Body>
    </Card>
  );
}

export default GameCard;
