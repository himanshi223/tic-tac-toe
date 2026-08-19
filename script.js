const Cell = ()=>{
    let value = "-";

    const markCell = (marker)=>{
        value = marker;
    }

    const getValue = ()=> value;

    return  {
        markCell, getValue
    };
};


const board = (()=>{
    const board = [];
    const rows = 3;
    const columns = 3;
    for(let i=0;i<rows;i++){
        board.push([]);
        for(let j=0;j<columns;j++){
            board[i].push(Cell());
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

        if(cellValue == "-"){
            cell.markCell(marker);
        }
        else
            return "invalid";
    }

    return {
        getBoard,  printBoard, markBoard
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
        console.log(`${currentPlayer.getName()}'s turn`);
        if(board.markBoard(currentPlayer.getMarker(), row, column)!=="invalid"){
            if(winner()){
                console.log("winner "+winner());
            }
            else if(tie()){
                console.log("tied")
            }
            else {
                board.printBoard();
                changePlayer();
            }
        }
        else
            console.log("Cell already taken");
    }

    const winner = ()=>{
        const currBoard = board.getBoard();
        let first, second, third;
        //checking row wise
        for(let i=0;i<3;i++){
            first =  currBoard[i][0].getValue();
            second = currBoard[i][1].getValue();
            third = currBoard[i][2].getValue();
            if(first == second && second == third && third !== "-" ){
                return first === player1.getMarker()? player1.getName():player2.getName();
            }
        }
        //checking column wise
        for(i=0;i<3;i++){
            first =  currBoard[0][i].getValue();
            second = currBoard[1][i].getValue();
            third = currBoard[2][i].getValue();
            if(first == second && second == third && third !== "-" ){
                return first === player1.getMarker()? player1.getName():player2.getName();
            }
        }
        //check diagonal left to right
        first =  currBoard[0][0].getValue();
        second = currBoard[1][1].getValue();
        third = currBoard[2][2].getValue();
        if(first == second && second == third && third !== "-" ){
            return first === player1.getMarker()? player1.getName():player2.getName();
        }


        first =  currBoard[0][1].getValue();
        second = currBoard[1][1].getValue();
        third = currBoard[2][0].getValue();
        if(first == second && second == third && third !== "-" ){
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
            if(cell.getValue()=="-")
                isTie = false;
        }));
        console.log(isTie);

        return isTie;
    }


    return {
        playRound,
        getBoard : board.getBoard
    }

}

const game = GameController();