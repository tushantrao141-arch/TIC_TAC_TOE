let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector(".btn1");
let h=document.querySelector("h1");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let newGameButton = document.querySelector(".newgame");
let game=document.querySelector(".game");
let turnO = true;
msgContainer.style.display="none";
// Winning patterns
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

// Function to check if there is a winner
const checkWinner = () => {
    for (let pattern of winPatterns) {
       let box1=boxes[pattern[0]].innerHTML;
       let box2=boxes[pattern[1]].innerHTML;
       let box3=boxes[pattern[2]].innerHTML;

        if (box1 !== "" && box1 === box2 && box2 === box3) {
            showWinner(box1);
            console.log(`winner is ${box1}`);
            // return true;
        }
    }

    // Check for draw
    if (Array.from(boxes).every((box) => box.innerText !== "")) {
       console.log("it is draw");
        msg.innerHTML = "It's a Draw!";
        // msgContainer.classList.remove("hide");
        msgContainer.style.display="initial"
        game.style.display="none";
        disableAllBoxes();
        // return true;
    }
    // return false;
 };

// Function to display the winner
const showWinner = (winner) => {
    msg.innerHTML = `Winner is ${winner}`;
    // msgContainer.classList.remove("hide");
    msgContainer.style.display="initial";

    game.style.display="none";
    disableAllBoxes();
    resetButton.style.display="none";
    h.style.display="none";
};

// Function to disable all boxes
const disableAllBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText === "") {
            box.innerText = turnO ? "O" : "X";
            turnO = !turnO;
            box.disabled = true;
            checkWinner();
        }
    });
});

// Function to reset the board for a new game
const resetGame = () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    turnO = true;
    msgContainer.style.display="none";
};
const newg=()=>{
    msgContainer.style.display="none";
    boxes.style.display="initial"
}
// Adding event listeners to each box

// Event listener for Reset button
resetButton.addEventListener("click", resetGame);

// Event listener for New Game button
newGameButton.addEventListener("click", newg);
