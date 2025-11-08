let buttons = document.querySelectorAll("button");
let turn = true;
let board = [ "","","" , "","","" , "","",""];
let player_win = false;

const win = [
    [0,1,2] , [3,4,5] , [6,7,8] ,
    [0,3,6] , [1,4,7] , [2,5,8] ,
    [0,4,8] , [2,4,6]

]

let medal = document.createElement("h3");
medal.id = "winnerMsg"; 
document.body.appendChild(medal);




buttons.forEach(function(btn, index) {
    btn.addEventListener("click", function() {

        //turn logic
        if (btn.innerText === "" && player_win == false) {
            if (turn) {
                btn.innerText = "X";
                board[index] = "X";
                turn = false;
            } else {
                btn.innerText = "O";
                board[index] = "O";
                turn = true;
            }
        }

        //updates the board
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].innerText = board[i];
        }


        //winning condition
        for (let pattern of win) {
            let [a,b,c] = pattern;
            if (board[a] != "" && board[a] == board[b] && board[b] == board[c] && player_win == false){
                medal.innerText = board[a] + " has won!";
                player_win = true

            }
        }

    });
});
