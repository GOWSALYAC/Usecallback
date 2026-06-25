import { useState, useCallback } from "react";

function NamePrinter() {
  const [username, setUsername] = useState("");

  const printName = useCallback(() => {
    console.log(username);
  }, [username]);

  return (
    <>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter your name"
      />

      <button onClick={printName}>
        Print Name
      </button>
    </>
  );
}

export default NamePrinter;