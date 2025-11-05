import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
    const [count, setCount] = useState(0);
    return (
        <div className="container">
            <button
                className="btn btn-danger"
                onClick={() => setCount((prev) => Math.max(prev - 1, 0))} disabled={count === 0}
            >
                -
            </button>
            <span>{count}</span>
            <button
                className="btn btn-success"
                onClick={() => setCount((prev) => Math.min(prev + 1, 10))} disabled={count === 10}
            >
                +
            </button>
        </div>
    );
};

export default Counter;
