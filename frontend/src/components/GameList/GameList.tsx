import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import GameCard from "../GameCard/GameCard";
import { useEffect, useState, useCallback } from "react";
import type { BoardGame } from "../../Types/BoardGame";
import { getAllGames } from "../../service/api.service";

interface Filters {
  categories: number[];
  mechanics: number[];
  searchTerm: string;
}

export default function GameList({ filters }: { filters: Filters }) {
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

  const filteredGames = games.filter((game) => {
    const searchMatch =
      !filters.searchTerm ||
      game.title.toLowerCase().includes(filters.searchTerm.toLowerCase());

    const categoryMatch =
      filters.categories.length === 0 ||
      filters.categories.every((catId) =>
        game.categories.some((cat) => cat.id === catId),
      );

    const mechanicMatch =
      filters.mechanics.length === 0 ||
      filters.mechanics.every((mechId) =>
        game.mechanics.some((mech) => mech.id === mechId),
      );

    return searchMatch && categoryMatch && mechanicMatch;
  });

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
      <h2 className="mb-4">Meus Jogos de Tabuleiro</h2>
      <Row className="g-4">
        {filteredGames.length > 0 ? (
          filteredGames.map((game) => (
            <Col key={game.id} xs={12} sm={6} md={4} lg={3}>
              <GameCard game={game} onRefresh={refreshGames} />
            </Col>
          ))
        ) : (
          <Col>
            <p className="text-muted">
              Nenhum jogo encontrado para os filtros selecionados.
            </p>
          </Col>
        )}
      </Row>
    </Container>
  );
}
