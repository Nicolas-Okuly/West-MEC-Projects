// Initialize the gameObject
let gameObject = Object.create(Object.prototype);
gameObject.letters = Array();
gameObject.guesses = Array();
gameObject.validGuesses = Array();
gameObject.time = Number(30);
gameObject.API = "https://api.dictionaryapi.dev/api/v2/entries/en/";

let int;

/**
 * Generate the random letters to use throughout the game.
 */
async function generateLetters() {
    // Empty the letters array and setup basic variables
    gameObject.letters = Array();

    const letters = [
        'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',
        'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p',
        'q', 'r', 's', 't', 'u', 'v', 'w', 'x',
        'y', 'z'
    ];
    const vowels = [
        'a', 'e', 'i', 'o', 'u'
    ];

    // Set letters and prevent duplicates
    let i = 0;
    while (i < 7) {
        let letter = Math.floor(Math.random() * letters.length);
        gameObject.letters.push(letters[letter]);
        letters.splice(letter, 1);
        i++;
    }

    // If there isn't a vowel, regenerate the list of letters
    let hasVowels = false;
    for (let vowel of vowels) {
        if(gameObject.letters.includes(vowel)) {
            hasVowels = true;
        }
    }
    if(!hasVowels) generateLetters();

    // Fill in the page
    document.getElementById("chars").innerHTML += gameObject.letters
}

/**
 * Handling timing and counting down.
 */
async function handleTime() {
    gameObject.time--;
    let timeItem = document.getElementById("time");
    timeItem.innerHTML = gameObject.time;

    if (gameObject.time == 0) {
        document.getElementById("guess").disabled = true;
        document.getElementById("guess").value = "Game Over!";
        clearInterval(int);

        let listItems = document.querySelectorAll("#wordlist li");
        let items = Array.from(listItems, item => item.textContent);
        let score = 0;
        
        for (let string of items) {
            score += string.length;
        }

        timeItem.style.color = "black";
        document.getElementById("timeHead").innerHTML = `Your score was: ${score}`;
        return;
    } else if (gameObject.time < 10) {
        timeItem.style.color = "red";
    } else {
        timeItem.style.color = "black";
    }
}

/**
 * Get the status of a word and see if it is a valid word.
 * @param {String} word Word to query as valid.
 * @returns {Boolean}
 */
async function queryWord(word) {
    let i = word.length - 1;
    while (i + 1 > 0) {
        if (!gameObject.letters.includes(word[i])) {
            i--;
            return false
        }
        else i--;
    }

    if (word.length < 3) return false;

    let listItems = document.querySelectorAll("#wordlist li");
    let items = Array.from(listItems, item => item.textContent);
    if (items.includes(word)) return false;

    try {
        // Fetch the response from a dictionary and return false if it's not found.
        const response = await (await fetch((gameObject.API + word))).json();
        if (response.title == "No Definitions Found") return false;
        return true;
    } catch (e) {
        // Return false if there's an error
        return false;
    }
}

async function main() {
    document.getElementById("chars").innerHTML += "";
    gameObject.letters = Array();
    await generateLetters();
}

async function checkGuess() {
    if (gameObject.time == 0) return;
    if (gameObject.time == 30) int = setInterval(handleTime, 1000);
    let guess = document.getElementById("guess").value;
    let valid = await queryWord(guess);

    if (valid == false)
        return document.getElementById("feedback").innerHTML = `${guess} is NOT a valid word.`;
    
    document.getElementById("wordlist").innerHTML += `
        <li>${guess}</li>
    `;
    document.getElementById("feedback").innerHTML = `${guess} is a valid word.`;
    document.getElementById("guess").value = '';
    gameObject.time += 5;
}

function resetGame() {
    gameObject.letters = Array();
    window.location = window.location;
}

main();

document.addEventListener("keydown", function (k) {
    if (k.key == "Enter") checkGuess();
});
