import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import GameCard from "../GameCard/GameCard";
import { useEffect, useState, useCallback } from "react";
import type { BoardGame } from "../../Types/BoardGame";
import { getAllGames } from "../../service/api.service";

export default function GameList() {
  const [games, setGames] = useState<Array<BoardGame>>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshGames = useCallback(() => {
    setLoading(true);
    getAllGames()
      .then((data) => {
        setGames(data);
      })
      .catch((err) => {
        console.error("ERRO no carregamento da lista de jogos!", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    refreshGames();
  }, [refreshGames]);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Carregando...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4">Explore Jogos de Tabuleiro</h2>
      <Row className="g-4">
        {games.length > 0 ? (
          games.map((game) => (
            <Col key={game.id} xs={12} sm={6} md={4} lg={3}>
              <GameCard game={game} onRefresh={refreshGames} />
            </Col>
          ))
        ) : (
          <Col>
            <p className="text-muted">Nenhum jogo encontrado.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
}
