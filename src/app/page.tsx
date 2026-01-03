'use client';
import { useState } from "react";
import Image from "next/image";

export default function Home() {

  const [message, setMessage] = useState("Wait for click button");
  return (
    <div className="p-20 text-center"> 
      <h1 className = "text-2xl font-bold"> {message} </h1>
      <button onClick={() => setMessage("Hey Boat , You are start for leaning about React")}>
        Click Me
      </button>
    </div>
  );
}
