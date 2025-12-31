import { useState } from "react";
import { Scores } from "./Scores.jsx";
import { CardContainer } from "./CardContainer.jsx";

function Main () {
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    return (
        <main>
            <Scores currentScore = {score} highScore = {highScore}  />
            <CardContainer score = {score} highScore = {highScore} setScore = {setScore} setHighScore = {setHighScore} />
        </main>
    );
}

export { Main };