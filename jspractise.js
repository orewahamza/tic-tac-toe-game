let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetbtn");
let newBtn = document.querySelector("#newbtn");
let winningPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
let turn = 'playerO';
let winText = document.querySelector("#winText");
let count = 0;
//main work
boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (turn === 'playerO') {
            turn = 'playerX';
            box.innerHTML = '<h1 style="color:#B24C63;">O</h1>';
            count++;
        }
        else {
            turn = 'playerO';
            box.innerHTML = '<h1 style="color:#242038;">X</h1>';
            count++;
        }
        box.disabled = true;
        for (pattern of winningPattern) {
            let pos1 = boxes[pattern[0]].innerText;
            let pos2 = boxes[pattern[1]].innerText;
            let pos3 = boxes[pattern[2]].innerText;
            if (pos1 != "" && pos2 != "" && pos3 != "") {
                if (pos1 === pos2 && pos2 === pos3) {
                    boxes.forEach((box) => {
                        box.disabled = true;
                    })
                    winText.style.display = 'block';
                    if (pos1 === "O") {
                        winText.innerHTML = `WINNER IS <span style="color:#B24C63">${pos1}</span>`;
                    } else {
                        winText.innerHTML = `WINNER IS <span style="color:#242038">${pos1}</span>`;
                    }
                }
            }
        }
        if (count === 9) {
            winText.style.display = 'block';
            winText.innerHTML = `MATCH DRAWN`;
        }

    }
    )


    resetBtn.addEventListener('click', () => {
        location.reload();
    })
    newBtn.addEventListener('click', () => {
        location.reload();
    })
})