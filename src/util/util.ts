import { CONST_TITLES } from "./consts";

const getTitles = () => {
    const numRandomTitles = 8;
    const randSet = new Set();

    const chosenTitles = [];
    for(let i = 0; i < numRandomTitles - 1; i++) {
        let rand = 0;
        do {
        rand = Math.floor(Math.random() * CONST_TITLES.length);
        } while (randSet.has(rand));

        randSet.add(rand);
        chosenTitles.push(CONST_TITLES[rand]);
    }

    return [...chosenTitles, 'engineers'];
}

export {getTitles};