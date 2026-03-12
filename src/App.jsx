import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {

  const passwordRef = useRef(null)

  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [char, setChar] = useState(false);
  const [number, setNumber] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) {
      string += "0123456789";
    }
    if (char) {
      string += "!@#$%^&*-_+=[]{}~`";
    }

    for (let i = 0; i < length; i++) {
      let charr = Math.floor(Math.random() * string.length + 1);
      pass += string.charAt(charr);
    }

    setPassword(pass);
  }, [length, char, number]);

  const copyPassword = ()=>{
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  }

  useEffect(() => {
    passwordGenerator();
  }, [length, char, number, passwordGenerator]);

  return (
    <div className="w-full max-w-lg mx-auto shadow-md rounded-lg px-10 py-6 my-50 bg-gray-800 text-orange-500  ">
      <h1 className="text-white text-3xl text-center my-6">
        Password Generator
      </h1>
      <div className="flex shadow rounded-md overflow-hidden mb-8">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-3"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPassword}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer "
        >
          Copy
        </button>
      </div>
      <div className="flex text-md gap-x-4 px- mt-5 ">
        <div className="flex items-center gap-x-1 ">
          <input
            type="range"
            value={length}
            min={6}
            max={50}
            onChange={(e) => setLength(e.target.value)}
            className="cursor-pointer"
            name=""
            id=""
          />
          <label htmlFor="">Length: {length} </label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            value={number}
            // defaultChecked={number}
            onClick={() => setNumber((prev) => !prev)}
            name=""
            id=""
          />
          <label htmlFor="">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            value={char}
            onClick={() => setChar((prev) => !prev)}
            name=""
            id=""
          />
          <label htmlFor="">Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
