const GRID_SIZE = 5;

let playerPos = { row: 2, col: 2 };
let catsRescued = 0;
let cats = [];
let zombies = [];
let gameOver = false;

const roomDescriptions = [
    "Du är i en mörk korridor. Väggarna är täckta av mögel.",
    "Du ser ett övergivet väntrum. Stolar är välta.",
    "Du är i ett gammalt operationsrum. Lampan flimrar.",
    "Du ser ett mörkt trapphus. Det luktar ruttet.",
    "Du är i ett övergett laboratorium. Glasskärvor överallt."
];

const grid = [
    [0, 1, 2, 3, 4],
    [3, 2, 1, 0, 3],
    [4, 0, 2, 1, 4],
    [1, 3, 0, 4, 2],
    [2, 4, 3, 1, 0]
];

function startGame() {
    playerPos = { row: 2, col: 2 };
    catsRescued = 0;
    gameOver = false;

    let positions = [];
    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            if (!(r === 2 && c === 2)) {
                positions.push({ row: r, col: c });
            }
        }
    }

    positions.sort(() => Math.random() - 0.5);

    cats = positions.slice(0, 5);
    zombies = positions.slice(5, 6);

    document.querySelectorAll("#controls button").forEach(btn => btn.disabled = false);

    document.getElementById("message").innerHTML = "";
    updateGame();
}

function move(direction) {
    if (gameOver) return;

    let newRow = playerPos.row;
    let newCol = playerPos.col;

    if (direction === 'N') newRow--;
    else if (direction === 'S') newRow++;
    else if (direction === 'V') newCol--;
    else if (direction === 'Ö') newCol++;

    if (newRow < 0 || newRow >= GRID_SIZE || newCol < 0 || newCol >= GRID_SIZE) {
        document.getElementById("message").innerHTML = "Du kan inte gå åt det hållet!";
        return;
    }

    playerPos.row = newRow;
    playerPos.col = newCol;

    updateGame();
}

function updateGame() {
    let roomType = grid[playerPos.row][playerPos.col];
    document.getElementById("location-description").innerHTML = roomDescriptions[roomType];

    cats = cats.filter(cat => {
        if (cat.row === playerPos.row && cat.col === playerPos.col) {
            catsRescued++;
            document.getElementById("message").innerHTML = "Du räddade en katt!";
            return false;
        }
        return true;
    });

    moveZombies();

    zombies.forEach(zombie => {
        if (zombie.row === playerPos.row && zombie.col === playerPos.col) {
            gameOver = true;
            document.getElementById("zombie-overlay").classList.add("active");
            document.querySelectorAll("#controls button").forEach(btn => btn.disabled = true);
        }
    });

    if (catsRescued === 5) {
        document.getElementById("message").innerHTML = "Du räddade alla katter! Du vann!";
        gameOver = true;
        document.querySelectorAll("#controls button").forEach(btn => btn.disabled = true);
    }

    document.getElementById("status").innerHTML =
        "Räddade katter: " + catsRescued + "/5 | Zombies kvar: " + zombies.length;
}

function moveZombies() {
    zombies.forEach(zombie => {
        if (Math.random() < 0.85) {
            if (Math.abs(zombie.row - playerPos.row) > Math.abs(zombie.col - playerPos.col)) {
                zombie.row += zombie.row < playerPos.row ? 1 : -1;
            } else {
                zombie.col += zombie.col < playerPos.col ? 1 : -1;
            }
        }
    });
}

function stangOverlay() {
    document.getElementById("zombie-overlay").classList.remove("active");
    startGame();
}

startGame();
