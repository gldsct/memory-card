function shuffleArray (array) {
    let shuffledArray = [...array];
    for (let i = shuffledArray.length - 1; i > 0; i--) {
        const randomIdx = Math.floor(Math.random() * (i + 1));
        [shuffledArray[i], shuffledArray[randomIdx]] = [shuffledArray[randomIdx], shuffledArray[i]];
    }

    return shuffledArray;
}

export { shuffleArray };