let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

// Initialize the game by setting the value inside next-lbl to nextPlayer
document.getElementById('next-lbl').innerText = nextPlayer;

// This call will create the buttons needed for the gameboard.
createGameBoard();

function createGameBoard() {
    // Programmatically add a button with square brackets enclosing an empty space to each cell in the gameboard
    const cells = document.querySelectorAll('td');
    for (let i = 0; i < cells.length; i++) {
        const btn = document.createElement('button');
        btn.innerText = '[ ]';
        // Add the click event listener for each button
        btn.addEventListener('click', takeCell);
        // Append the button to the table cell
        cells[i].appendChild(btn);
    }
}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event) {
    let btn = event.target;

    // Replace the space inside its square brackets with the value in the nextPlayer
    btn.innerText = `[${nextPlayer}]`;

    // Make the button clickable only once
    btn.disabled = true;

    // Switch the next player
    nextPlayer = nextPlayer === 'X' ? 'O' : 'X';
    document.getElementById('next-lbl').innerText = nextPlayer;

    // Check if the game is over
    if (isGameOver()) {
        document.getElementById('game-over-lbl').innerHTML = '<h1>Game Over</h1>';
    }
}

function isGameOver() {
    // This function returns true if all the buttons are disabled and false otherwise 
    const btns = document.querySelectorAll('button');
    for (let i = 0; i < btns.length; i++) {
        if (!btns[i].disabled) {
            return false;
        }
    }
    return true;
}