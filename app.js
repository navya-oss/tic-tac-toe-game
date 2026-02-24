let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-but");
let newGameBtn = document.querySelector("#new-but");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // true -> O, false -> X
let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle box click
boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (board[index] === "" && !msgContainer.classList.contains("show")) {
            board[index] = turnO ? "O" : "X";
            box.innerText = board[index];
            turnO = !turnO;
            checkWinner();
        }
    });
});

// Check for a winner
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            showWinner(board[a]);
            return;
        }
    }
    if (!board.includes("")) {
        showWinner("Draw");
    }
};

// Show winner message
const showWinner = (winner) => {
    msg.innerText = winner === "Draw" ? "It's a Draw!" : `${winner} Wins!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

// Disable boxes after game ends
const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

// Reset game
const resetGame = () => {
    board = ["", "", "", "", "", "", "", "", ""];
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    msgContainer.classList.add("hide");
    turnO = true;
};

// Attach reset event listeners
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);
