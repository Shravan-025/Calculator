import React from "react";
import { useState } from "react";
import '../styles/button.css';

function Button({ onInput,onEnter}) {
    //Function for keyboard
    
    return (
        <>
            <div className="grid grid-cols-4 gap-4">
                <button className="CE" onClick={() => onInput("CE")()}>CE</button>
                <button className="backspace" onClick={() => onInput("X")}>⌫</button>
                <button className="operator" onClick={() => onInput("/")} onKeyDown={(e)=>{if(e.key==="/") handlekey("/")}}>/</button>
                <button className="operator" onClick={() => onInput("*")}>*</button>
                <button className="number" onClick={() => onInput("7")}>7</button>
                <button className="number" onClick={() => onInput("8")}>8</button>
                <button className="number" onClick={() => onInput("9")}>9</button>
                <button className="operator" onClick={() => onInput("+")}>+</button>
                <button className="number" onClick={() => onInput("4")}>4</button>
                <button className="number" onClick={() => onInput("5")}>5</button>
                <button className="number" onClick={() => onInput("6")}>6</button>
                <button className="operator" onClick={() => onInput("-")}>-</button>
                <button className="number" onClick={() => onInput("1")}>1</button>
                <button className="number" onClick={() => onInput("2")}>2</button>
                <button className="number" onClick={() => onInput("3")}>3</button>
                <button className="enter row-span-2" onClick={() => onEnter()}>Enter</button>
                <button className="number" onClick={() => onInput(".")}>.</button>
                <button className="number col-span-2" onClick={() => onInput("0")}>0</button>
            </div>

        </>
    )
}


export default Button;