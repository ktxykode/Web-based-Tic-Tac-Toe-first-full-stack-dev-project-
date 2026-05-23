let board;
let playerX = "X";
let xCount = 0;
let playerO = "O";
let currentPlayer = playerX;
let gameOver = false;

window.onload = function() {
    set_game();
}

function set_game() {
    board = [[" "," "," ",],
             [" "," "," ",],
             [" "," "," ",]]
     for (let row = 0; row < 3; row++){
        for (let column = 0; column < 3; column++){
            //<div id="0,0" class="tile" class="hori/vert-line"></div>
            let tile = document.createElement("div");
            tile.id = row.toString() + "," + column.toString();
            tile.classList.add("tile");
            if (row < 2){
                tile.classList.add("horizontal-line");
            }
            if (column < 2){
                tile.classList.add("vertical-line");
            }

            tile.addEventListener("click", set_tile);
            document.getElementById("board").append(tile);       
        }
     }

}

function set_tile(){
    if (gameOver || currentPlayer == playerO){
        return;
    }
    
    let coordinates = this.id.split(","); //"1,1" -> ["1","1"]
    let row = parseInt(coordinates[0]);
    let column = parseInt(coordinates[1]);

    if (board[row][column] != " "){
        return;
    }

    board[row][column] = currentPlayer;
    this.innerText = currentPlayer;

    xCount++;
    gameOver = check_winner_or_tie();
    currentPlayer = playerO
    bot()
}

function check_winner_or_tie(){
    let text = document.querySelector("h1");
    if (check_horizontal() || check_vertical() || check_diagonal()){
        text.textContent = currentPlayer + " won"
        return true;
    }
    else if (xCount == 5){
        text.textContent = "Tie"
        return true;
    }
    return false;
}

function check_horizontal(){
    for (let row = 0; row < 3; row++){
        if (board[row][0] == board[row][1] && board[row][1] == board[row][2] && board[row][0] != " "){
            //Mark each tile as winner
            for (let column = 0; column < 3; column++){ 
                let tile = document.getElementById(row.toString() + "," + column.toString());
                tile.classList.add("winner"); //This particular coor won
            }
            return true;
        }
    }
    return false;
}

function check_vertical(){
    for (let column = 0; column < 3; column++){
        if (board[0][column] == board[1][column] && board[1][column] == board[2][column] && board[0][column] != " "){
            for (let row=0; row<3; row++){
                let tile = document.getElementById(row.toString() + "," + column.toString());
                tile.classList.add("winner");
            }
            return true;
        }
    }
    return false;
}

function check_diagonal(){
    if (board[1][1] != " "){
        if (board[0][0] == board[1][1] && board[1][1] == board[2][2]){
            for (let i=0; i<3; i++){
                let tile = document.getElementById(i.toString() + "," + i.toString());
                tile.classList.add("winner");
            }
            return true;
        }
        else if (board[0][2] == board[1][1] && board[1][1] == board[2][0]){
            for (let i=0; i<3; i++){
                let tile = document.getElementById(i.toString() + "," + (2-i).toString());
                tile.classList.add("winner");
            }
            return true;
        }
    }
    return false;
}

function bot(){
    if (gameOver){
        return;
    }

    let row;
    let column;
    do {
        row = Math.floor(Math.random() * 3);
        column = Math.floor(Math.random() * 3);      
    } while (board[row][column] != " ")

    board[row][column] = currentPlayer;  

    let tile = document.getElementById(row.toString() + "," + column.toString());
    tile.innerText = currentPlayer;
    gameOver = check_winner_or_tie();
    currentPlayer = playerX;
}