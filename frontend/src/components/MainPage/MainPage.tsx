import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import NavBar from "../NavBar/NavBar";
import GameList from "../GameList/GameList";
import Filters from "../Filters/Filters";
import { useState } from "react";

export default function MainPage() {
  const [filters, setFilters] = useState<{
    categories: number[];
    mechanics: number[];
  }>({
    categories: [],
    mechanics: [],
  });
  const [searchTerm, setSearchTerm] = useState<string>("");

  return (
    <Container fluid className="p-0">
      <NavBar onSearch={setSearchTerm}></NavBar>
      <Container className="my-4">
        <Row>
          <Col md={3} className="mb-4">
            <Filters onFilterChange={setFilters} />
          </Col>
          <Col md={9}>
            <GameList filters={{ ...filters, searchTerm }}></GameList>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
