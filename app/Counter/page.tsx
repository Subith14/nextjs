"use client";

import React, { useState } from "react";

type CounterProps = {
};



export default function Counter(props: CounterProps) {
    const [count , setCount] = useState<number>(0)

    const handleClick=():void=>{
       setCount(count+1)
    }

  return (
    <div>
        <button className="border-2 rounded-[7px] shadow-amber-500 p-2 bg-amber-600 text-amber-50 hover:bg-amber-800" onClick={handleClick}>Count {count}</button>
    </div>
  );
}