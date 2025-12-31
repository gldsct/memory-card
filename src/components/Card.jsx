import { useState, useEffect } from "react";
import "../styles/Card.css";

function LoadingSpinner () {
    return (
        <div className = "loading-spinner"></div>
    );
}

function Card ({ id, eventHandler }) {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const url = `https://dragonball-api.com/api/characters/${id}`;
        const controller = new AbortController();

        fetch(url, { signal: controller.signal })
        .then(response => {
                if (response.status > 400) throw Error("Server error.");
                return response.json();
            }
        )
        .then(response => {
            setData({
                id: response.id,
                name: response.name,
                image: response.image,
                affiliation: response.affiliation,
            });
        })
        .catch(error => {
            if (error.name === "AbortError") {
                console.log(`Aborted fetching ${url}`);
                return;
            }
            setError(error);
        })
        .finally(() => setLoading(false));

        return (() => controller.abort());
    }, [id]);

    return (
        <li className = "memory-card" onClick = {eventHandler}>
            {loading && <LoadingSpinner />}
            {error && <p>Error: {error.message}</p>}
            {data && <>
                <img src = {data.image} alt = {data.name + ", a Dragon Ball '" + data.affiliation + "' character, posing while looking straight ahead"} height = {450} />
                <h3>{data.name}</h3>
            </>}
        </li>
    );
}

export { Card };