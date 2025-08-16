import React from 'react'
import './Chessboard.css'
const verticalAxis = ['1', '2', '3', '4', '5', '6', '7', '8'];
const horizontalAxis = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',]

const Chessboard = () => {

    const board = [];

    for (let i = 0; i < horizontalAxis.length; i++) {
        for (let j = 0; j < verticalAxis.length; j++) {
            board.push(<div>{9 - verticalAxis[i]} {horizontalAxis[j]}</div>)
        }
    }

    return (
        <div className='chessboard'>
            {board}
        </div>
    )
}

export default Chessboard