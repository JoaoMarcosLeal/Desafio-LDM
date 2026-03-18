import { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col, Badge } from "react-bootstrap";
import { 
  type BoardGame, 
  type Category, 
  type Mechanic, 
  UpdateBoardGameSchema 
} from "../../Types/BoardGame";
import {
  updateGame,
  deleteGame,
  getAllCategories,
  getAllMechanics,
} from "../../service/api.service";
import { z } from "zod";

interface GameDetailsModalProps {
  game: BoardGame;
  show: boolean;
  onHide: () => void;
  onRefresh: () => void;
}

export default function GameDetailsModal({
  game,
  show,
  onHide,
  onRefresh,
}: GameDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedGame, setEditedGame] = useState<Partial<BoardGame>>({ ...game });
  const [categories, setCategories] = useState<Category[]>([]);
  const [mechanics, setMechanics] = useState<Mechanic[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>(
    game.categories.map((c) => c.id),
  );
  const [selectedMechanicIds, setSelectedMechanicIds] = useState<number[]>(
    game.mechanics.map((m) => m.id),
  );

  useEffect(() => {
    if (show) {
      setEditedGame({ ...game });
      setSelectedCategoryIds(game.categories.map((c) => c.id));
      setSelectedMechanicIds(game.mechanics.map((m) => m.id));
      setIsEditing(false);

      getAllCategories().then(setCategories).catch(console.error);
      getAllMechanics().then(setMechanics).catch(console.error);
    }
  }, [show, game]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    setEditedGame((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleToggleCategory = (id: number) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleMechanic = (id: number) => {
    setSelectedMechanicIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleUpdate = async () => {
    try {
      const updateData = {
        title: editedGame.title,
        description: editedGame.description,
        releaseYear: editedGame.releaseYear,
        minPlayers: editedGame.minPlayers,
        maxPlayers: editedGame.maxPlayers,
        playingTime: editedGame.playingTime,
        imageUrl: editedGame.imageUrl,
        categoryIds: selectedCategoryIds,
        mechanicIds: selectedMechanicIds,
      };

      // Validate data with Zod
      const validatedData = UpdateBoardGameSchema.parse(updateData);

      await updateGame(game.id, validatedData);
      onRefresh();
      setIsEditing(false);
      onHide();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessages = error.issues.map(err => `${err.path.join(".")}: ${err.message}`).join("\n");
        alert("Erro de validação:\n" + errorMessages);
      } else {
        console.error("Erro ao atualizar jogo:", error);
        alert("Falha ao atualizar o jogo.");
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Tem certeza que deseja excluir "${game.title}"?`)) {
      try {
        await deleteGame(game.id);
        onRefresh();
        onHide();
      } catch (error) {
        console.error("Erro ao deletar jogo:", error);
        alert("Falha ao deletar o jogo.");
      }
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>{isEditing ? "Editar Jogo" : game.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {isEditing ? (
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Título</Form.Label>
              <Form.Control
                name="title"
                value={editedGame.title}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Descrição</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={editedGame.description}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Ano de Lançamento</Form.Label>
                  <Form.Control
                    type="number"
                    name="releaseYear"
                    value={editedGame.releaseYear}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Tempo de Jogo (min)</Form.Label>
                  <Form.Control
                    type="number"
                    name="playingTime"
                    value={editedGame.playingTime}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Mín. Jogadores</Form.Label>
                  <Form.Control
                    type="number"
                    name="minPlayers"
                    value={editedGame.minPlayers}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Máx. Jogadores</Form.Label>
                  <Form.Control
                    type="number"
                    name="maxPlayers"
                    value={editedGame.maxPlayers}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>URL da Imagem</Form.Label>
              <Form.Control
                name="imageUrl"
                value={editedGame.imageUrl}
                onChange={handleInputChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Categorias</Form.Label>
              <div className="d-flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Form.Check
                    key={cat.id}
                    type="checkbox"
                    label={cat.name}
                    checked={selectedCategoryIds.includes(cat.id)}
                    onChange={() => handleToggleCategory(cat.id)}
                  />
                ))}
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Mecânicas</Form.Label>
              <div className="d-flex flex-wrap gap-2">
                {mechanics.map((mec) => (
                  <Form.Check
                    key={mec.id}
                    type="checkbox"
                    label={mec.name}
                    checked={selectedMechanicIds.includes(mec.id)}
                    onChange={() => handleToggleMechanic(mec.id)}
                  />
                ))}
              </div>
            </Form.Group>
          </Form>
        ) : (
          <Row>
            <Col md={5}>
              <img
                src={game.imageUrl}
                alt={game.title}
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            <Col md={7}>
              <p>
                <strong>Descrição:</strong> {game.description}
              </p>
              <p>
                <strong>Lançamento:</strong> {game.releaseYear}
              </p>
              <p>
                <strong>Jogadores:</strong> {game.minPlayers} a{" "}
                {game.maxPlayers}
              </p>
              <p>
                <strong>Duração:</strong> {game.playingTime} minutos
              </p>
              <div className="mb-3">
                <strong>Categorias:</strong>
                <br />
                {game.categories.map((cat) => (
                  <Badge key={cat.id} bg="primary" className="me-1">
                    {cat.name}
                  </Badge>
                ))}
              </div>
              <div className="mb-3">
                <strong>Mecânicas:</strong>
                <br />
                {game.mechanics.map((mec) => (
                  <Badge key={mec.id} bg="secondary" className="me-1">
                    {mec.name}
                  </Badge>
                ))}
              </div>
            </Col>
          </Row>
        )}
      </Modal.Body>
      <Modal.Footer>
        {!isEditing ? (
          <>
            <Button variant="danger" className="me-auto" onClick={handleDelete}>
              Excluir
            </Button>
            <Button variant="secondary" onClick={onHide}>
              Fechar
            </Button>
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Editar
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={() => setIsEditing(false)}>
              Cancelar
            </Button>
            <Button variant="success" onClick={handleUpdate}>
              Salvar Alterações
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
}
