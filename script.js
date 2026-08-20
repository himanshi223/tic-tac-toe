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


const gameBoard= (()=>{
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
    const getName = ()=>name;
    const getMarker = ()=>marker;

    return{getName, getMarker};
}


const GameController = (player1, player2)=>{
    let currentPlayer = player1;

    const getCurrentPlayer = ()=>currentPlayer;
    const getNextPlayer = ()=>currentPlayer === player1? player2:player1;
    const changePlayer = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }

    const winner = ()=>{
        const currBoard = gameBoard.getBoard();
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
                return first === player1.getMarker()? player1:player2;
            }
        }
        //check diagonal left to right
        first =  currBoard[0][0].getValue();
        second = currBoard[1][1].getValue();
        third = currBoard[2][2].getValue();
        if(first == second && second == third && third !== "" ){
            return first === player1.getMarker()? player1:player2;
        }


        first =  currBoard[0][2].getValue();
        second = currBoard[1][1].getValue();
        third = currBoard[2][0].getValue();
        if(first == second && second == third && third !== "" ){
            return first === player1.getMarker()? player1:player2;
        }
            return false;
    }

    const tie= ()=>{
        const currBoard = gameBoard.getBoard();
        let isTie = true;
        currBoard
            .forEach((row)=>row
            .forEach((cell)=>{
            if(cell.getValue()=="")
                isTie = false;
        }));

        return isTie;
    }

    const playRound = (row, column) =>{
        let result;
        if(!winner() && !tie()){
            result = gameBoard.markBoard(currentPlayer.getMarker(), row, column);
        }
        let winningPlayer = winner();
        if(winningPlayer){
            return "winner";
        }
        if(tie()){
            return "tied";
        }
        if(result != "invalid"){
            changePlayer();
        }
    }


    return {
        playRound,
        getCurrentPlayer,
        getNextPlayer
    }

}

const displayController = (()=>{
    const board = gameBoard.getBoard();
    const playerInfo = document.querySelector("#player-info")
    const status = document.querySelector(".status");
    const gameContainer = document.querySelector(".game-container");
    const buttonContainer = document.querySelector(".start-restart-button");

    let player1;
    let player2;

    
    const addStartButton = ()=>{

        const startButton = document.createElement("button");
        startButton.classList.add("start");
        startButton.textContent = "Start";
        buttonContainer.appendChild(startButton);
        startButton.addEventListener("click",()=>{
            
            playerInfo.showModal();
            const form = document.querySelector("#player-info form")
            const closeButton = document.querySelector("#player-info .close");
            const submitButton = document.querySelector("#player-info .submit");

            const submitClicked = (e)=>{
                e.preventDefault();

                let player1Input = document.querySelector("#player1").value;
                let player2Input = document.querySelector("#player2").value;
                player1 = player1Input === "" ? "player1":player1Input;
                player2 = player2Input === "" ? "player2":player2Input;
                form.reset();
                playerInfo.close();    
                submitButton.removeEventListener("click",submitClicked);
                startButton.remove();

                const game = GameController(Player(player1,"x"),Player(player2,"o"));
                let activePlayer = game.getCurrentPlayer();
                status.textContent = activePlayer.getName() + "(" + activePlayer.getMarker() +")'s turn";
                const renderBoard = ()=>{
                    gameContainer.textContent ="";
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
                                btn.addEventListener("click",(e)=> updateState(e));
                            }
                        )
                    );
                }

                const updateState = (e)=>{
                    cell = e.target;
                    result = game.playRound(cell.dataset.row, cell.dataset.column);
                    let currentPlayer = game.getCurrentPlayer();
                    
                    if(result === "tied"){
                        status.textContent = "Match tied";
                        e.target.removeEventListener("click", updateState);
                    }

                    else if(result === "winner"){
                        status.textContent ="";
                        status.textContent = currentPlayer.getName() + "(" + currentPlayer.getMarker() + ") won!";
                        e.target.removeEventListener("click", updateState);
                    }

                    else {
                        status.textContent = currentPlayer.getName() + "(" + currentPlayer.getMarker() +")'s turn."
                    }
                    renderBoard();
                }
                renderBoard();
                addResetButton();
            }

            submitButton.addEventListener("click",submitClicked);


            form.addEventListener("keydown",(e)=>{
                if(e.keyCode==13){
                e.preventDefault();
            }
            });


            closeButton.addEventListener("click",(e)=>{
                e.preventDefault();
                form.reset();
                playerInfo.close();
            })
        });
    }

    const addResetButton = ()=>{
        const resetButton= document.createElement("button");
        resetButton.classList.add("reset");
        resetButton.textContent = "Reset";
        buttonContainer.appendChild(resetButton);
        resetButton.addEventListener("click", ()=>{
            resetButton.remove();
            addStartButton();
            gameBoard.resetBoard();
            status.textContent = "";
            gameContainer.textContent = "";
        });
    }

    addStartButton();
    
})();





