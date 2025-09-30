import React, { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("⏳ Timer started");

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup when component unmounts
    return () => {
      clearInterval(interval);
      console.log("🛑 Timer stopped");
    };
  }, []);

  return (
    <div className="p-6 bg-white border rounded-2xl shadow-md text-center">
      <h2 className="text-2xl font-semibold">⏱️ Timer: {seconds} seconds</h2>
    </div>
  );
}

export default Timer;
