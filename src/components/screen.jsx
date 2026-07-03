import { useState } from 'react';
import '../styles/screen.css';


function Screen({ expression, result }) {
    console.log(expression)
    return (
        <>
            <div className="screen">
                <div className="screen-expression">{expression}</div>
                <div className="screen-result">{result}</div>
            </div>
        </>
    )
}

export default Screen;