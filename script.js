const Cell = ()=>{
    let value = "";

    const markCell = (marker)=>{
        value = marker;
    }

    const getValue = ()=> value;

    const resetCell = () =>{
        value = "";
    }

    return  {
        markCell, getValue, resetCell
    };
};


const board = (()=>{
    let board =[];
    const rows = 3;
    const columns = 3;

    const setBoard = ()=>{
        for(let i=0;i<rows;i++){
            board.push([]);
            for(let j=0;j<columns;j++){
                board[i].push(Cell());
            }
        }
    }

    const getBoard = ()=> board;

    const printBoard = ()=>{
        let display = "";
        board.forEach((row)=>
            {
            row.forEach((cell)=>{
                display += cell.getValue();
            })
            display += "\n";
        })

        console.log(display);
    }

    const markBoard = (marker, row, column)=>{
        const cell =  board[row][column];
        let cellValue = cell.getValue();

        if(cellValue == ""){
            cell.markCell(marker);
        }
        else
            return "invalid";
    }

    const resetBoard = ()=>{
        board.forEach((row)=>row.forEach((cell)=>cell.resetCell()));
    }

    setBoard();

    return {
        getBoard,  printBoard, markBoard, resetBoard
    };
})();




const Player = (name, marker)=>{
    const player = {
        name,
        marker
    }
    const getName = ()=>player.name;
    const getMarker = ()=>player.marker;

    return{getName, getMarker};
}


const GameController = (player1= Player("player1","x"), player2 = Player("player2","o"))=>{
    let currentPlayer = player1;

    const changePlayer = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }

    const playRound = (row, column) =>{
        if(!winner() && !tie()){
            if(board.markBoard(currentPlayer.getMarker(), row, column)!=="invalid"){
            board.printBoard();
            changePlayer();
            }
        }
        if(winner()){
            return winner();
        }
        if(tie()){
            return "tied";
        }
    }

    const winner = ()=>{
        const currBoard = board.getBoard();
        let first, second, third;
        //checking row wise
        for(let i=0;i<3;i++){
            first =  currBoard[i][0].getValue();
            second = currBoard[i][1].getValue();
            third = currBoard[i][2].getValue();
            if(first == second && second == third && third !== "" ){
                return first === player1.getMarker()? player1.getName():player2.getName();
            }
        }
        //checking column wise
        for(i=0;i<3;i++){
            first =  currBoard[0][i].getValue();
            second = currBoard[1][i].getValue();
            third = currBoard[2][i].getValue();
            if(first == second && second == third && third !== "" ){
                return first === player1.getMarker()? player1.getName():player2.getName();
            }
        }
        //check diagonal left to right
        first =  currBoard[0][0].getValue();
        second = currBoard[1][1].getValue();
        third = currBoard[2][2].getValue();
        if(first == second && second == third && third !== "" ){
            return first === player1.getMarker()? player1.getName():player2.getName();
        }


        first =  currBoard[0][2].getValue();
        second = currBoard[1][1].getValue();
        third = currBoard[2][0].getValue();
        if(first == second && second == third && third !== "" ){
            return first === player1.getMarker()? player1.getName():player2.getName();
        }
            return false;
    }

    const tie= ()=>{
        const currBoard = board.getBoard();
        let isTie = true;
        currBoard
            .forEach((row)=>row
            .forEach((cell)=>{
            if(cell.getValue()=="")
                isTie = false;
        }));
        console.log(isTie);

        return isTie;
    }


    return {
        playRound,
        getBoard : board.getBoard,
        resetBoard: board.resetBoard
    }

}

const displayController = (()=>{
    const game = GameController();
    const board = game.getBoard();
    const winnerMsg = document.querySelector(".winner-msg");
    const gameContainer = document.querySelector(".game-container");
    const resetButton = document.querySelector(".reset");

    const renderBoard = ()=>{
        gameContainer.textContent =""
        board.
            forEach((row,rowIndex)=>row.
            forEach(
                (cell,colIndex)=>{
                    const btn = document.createElement("button");
                    btn.classList.add("cell");
                    btn.textContent = cell.getValue();
                    btn.dataset.row=rowIndex;
                    btn.dataset.column=colIndex;
                    gameContainer.appendChild(btn);

                    btn.addEventListener(("click"),updateState);
                }
            )
        );
    }

    const updateState = (e)=>{
        cell = e.target;
        result = game.playRound(cell.dataset.row, cell.dataset.column);
        if(result == "tied"){
            winnerMsg.textContent = "tied";
        }

        if(result == "player1"){
            winnerMsg.textContent = "player 1 won";
        }

        if(result== "player2"){
            winnerMsg.textContent = "player 2 won";
        }
        renderBoard();
    }

    resetButton.addEventListener("click", ()=>{
        game.resetBoard();
        renderBoard();
    });



renderBoard();
})();





