let cells = document.querySelectorAll(".cell");

console.log(cells);

for(let cell of cells) {
    cell.addEventListener("click", handleClick, {once:true})
}

let circleTurn = true;


function handleClick(e) {
    console.log(e.target.innerHTML);

    // innerHtml
    let clickedCell = e.target;
    let turn = circleTurn ? "O" : "X";
    clickedCell.innerHTML = turn;

    // check win
    if(checkWin(turn)) {
        document.querySelector(".winner").classList.add("show")
        document.querySelector(".win-msg").innerHTML = `${turn} won the Game🥳🎉`
        winSound.play();
    }

    else if(checkDraw()) {
        document.querySelector(".winner").classList.add("show")
        document.querySelector(".win-msg").innerHTML = "Game draw😵‍💫";
        drawSound.play();
    }
    else{

        // switch turn 
        circleTurn = !circleTurn;
    }

    // draw
}


let winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

function checkWin(turn) {
   return winConditions.some((innerArray) => {
        return innerArray.every((val) => {
            return (cells[val].innerHTML == turn)
        })
    })
}


let arr = [];

for(let cell of cells) {
    arr.push(cell);
}

function checkDraw() {
    return arr.every((el) => {
        return el.innerHTML == "X" || el.innerHTML == "O";
    })
}
 
// refresh button

let btn = document.querySelector("button")
btn.addEventListener("click", () => {
    window.location.reload();
})

const winSound = new Audio("./sound/win.mp3");
const drawSound = new Audio("./sound/draw.mp3");


