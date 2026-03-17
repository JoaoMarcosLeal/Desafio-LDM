import Container from "react-bootstrap/Container";
import NavBar from "../NavBar/NavBar";
import GameList from "../GameList/GameList";

export default function MainPage() {
  return (
    <Container fluid className="p-0">
      <NavBar></NavBar>
      <GameList></GameList>
    </Container>
  );
}
