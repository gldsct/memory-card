import "../styles/Header.css";
import dragonBall from "../assets/dragon-ball.png";

function Header () {
    return (
        <header>
            <img src = {dragonBall} alt = "A shiny, round, orange ball with 4 red stars engraved on it" width = {50} height = {50} />
            <h1>DBZ Memory Card</h1>
        </header>
    );
}

export { Header };