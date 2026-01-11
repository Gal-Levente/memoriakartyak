// legfelső címsor
const h1 = document.createElement('h1');
h1.innerText = 'Memóriakártyák';
document.body.appendChild(h1);

// ebbe jönnek a kártyák
const grid_container = document.createElement('div');
grid_container.classList.add('grid-container');
document.body.appendChild(grid_container);

// pontszám kijelző
const score = document.createElement('p');
score.innerText = 'Pontok: ';
document.body.appendChild(score);

const counter_span = document.createElement('span');
counter_span.id = 'score';
counter_span.innerText = '0';
score.appendChild(counter_span);

// gomb hogy újra lehessen indítani a játékot
const restart_div = document.createElement('div');
restart_div.classList.add('actions');
document.body.appendChild(restart_div);

const restart_button = document.createElement('button');
restart_button.innerText = 'Újraindítás';
restart_div.appendChild(restart_button);

// eseménykezelő a gombhoz
restart_button.addEventListener('click', restart);

// kártyák adatai, párosítva
const cards = [
  { name: "Aranybulla", pairId: 1 }, { name: "II. András", pairId: 1 },
  { name: "Tatárjárás", pairId: 2 }, { name: "IV. Béla", pairId: 2 },
  { name: "1301", pairId: 3 }, { name: "III. András", pairId: 3 },
  { name: "1541", pairId: 4 }, { name: "Háromrészre szakadás", pairId: 4 },
  { name: "Széchényi István", pairId: 5 }, { name: "MTA", pairId: 5 },
  { name: "II. Ulászló", pairId: 6 }, { name: "Dózsa György", pairId: 6 },
  { name: "Mátyás király", pairId: 7 }, { name: "Fekete sereg", pairId: 7 },
  { name: "Nándorfehérvár", pairId: 8 }, { name: "Hunyadi János", pairId: 8 },
  { name: "IV. László", pairId: 9 }, { name: "kun", pairId: 9 }
];
let first_card, second_card;
let lock_board = false;
let score_value = 0;

// kártyák összekeverése
function shuffleCards() {
    let currentIndex = cards.length, temporaryValue, randomIndex;

    // amíg vannak még elemek a tömbben
    while (0 !== currentIndex) {
        // egy elemet véletlenszerűen
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex -= 1;
        temporaryValue = cards[currentIndex];
        cards[currentIndex] = cards[randomIndex];
        cards[randomIndex] = temporaryValue;
    }
}

function generateCards() {
    for (let card of cards) {
        const card_element = document.createElement('div');
        card_element.classList.add('card');
        card_element.dataset.pairId = card.pairId;

        card_element.innerHTML = `
            <div class="front">
                <p class="card-text">${card.name}</p>
            </div>
            <div class="back"></div>
        `;

        grid_container.appendChild(card_element);
        card_element.addEventListener('click', flipCard);
    }
}

function flipCard() {
    if(lock_board) return;
    if(this === first_card) return;

    this.classList.add('flipped');

    if(!first_card) {
        first_card = this;
        return;
    }

    second_card = this;
    lock_board = true;

    checkForMatch();
}

function checkForMatch() {
    let isMatch = first_card.dataset.pairId === second_card.dataset.pairId;

    if(isMatch) {
        score_value++;
        counter_span.innerText = score_value;
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    first_card.removeEventListener('click', flipCard);
    second_card.removeEventListener('click', flipCard);

    resetBoard();
}

function unflipCards() {
    setTimeout(() => {
        first_card.classList.remove('flipped');
        second_card.classList.remove('flipped');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    first_card = null;
    second_card = null;
    lock_board = false;
}

function restart() {
    resetBoard();
    shuffleCards();
    score_value = 0;
    counter_span.innerText = score_value;
    grid_container.innerHTML = '';
    generateCards();
}

shuffleCards();
generateCards();