import { useState } from "react";
import { Card } from "./Card";
import { shuffleArray } from "../utils/shuffleArray";
import "../styles/CardContainer.css";

function CardContainer ({ score, highScore, setScore, setHighScore }) {
    const [order, setOrder] = useState(shuffleArray([1, 2, 3, 4, 5, 10, 11, 12, 13, 14, 17, 20, 30, 31, 32, 65]));
    const [memorizedCard, setMemorizedCard] = useState([]);

    function clickHandler (id) {
        const shuffledArray = shuffleArray(order);
        
        if (!memorizedCard.includes(id)) {
            setMemorizedCard([...memorizedCard, id]);
            setScore(score + 1);
            if ((score + 1) > highScore) setHighScore(highScore + 1);
        }
        else {
            setScore(0);
            setMemorizedCard([]);
        }
        
        setOrder(shuffledArray);
    }

    return (
        <div className = "card-container">
            <ul className = "card-items">
                {order.map(item => <Card key = {item} id = {item} eventHandler = {() => clickHandler(item)} />)}
            </ul>
        </div>
    );
}

export { CardContainer };