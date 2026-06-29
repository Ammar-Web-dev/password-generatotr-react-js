import { useState } from "react";
import { FiCopy } from "react-icons/fi";

function App() {
  const [length, setLength] = useState(12);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbol, setSymbol] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let charPool = "";

    if (upper) charPool += upperChars;
    if (lower) charPool += lowerChars;
    if (number) charPool += numberChars;
    if (symbol) charPool += symbolChars;

    if (!charPool) {
      alert("Please select at least one character type.");
      return;
    }

    let newPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charPool.length);
      newPassword += charPool[randomIndex];
    }

  setPassword(newPassword);
  };

  const copyPassword = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      alert("Password copied!");
    } catch {
      alert("Failed to copy password.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-6">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Password Generator
        </h2>

        {/* Password Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Your password"
            className="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-white outline-none border border-slate-600"
          />

          <button
            onClick={copyPassword}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg transition"
          >
            <FiCopy size={20} />
          </button>
        </div>

        {/* Length */}
        <div className="mt-6">
          <div className="flex justify-between text-white mb-2">
            <span>Password Length</span>
            <span>{length}</span>
          </div>

          <input
            type="range"
            min="4"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>

        {/* Checkboxes */}
        <div className="grid grid-cols-2 gap-4 mt-6 text-white">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={upper}
              onChange={() => setUpper(!upper)}
              className="accent-blue-500"
            />
            Uppercase
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={lower}
              onChange={() => setLower(!lower)}
              className="accent-blue-500"
            />
            Lowercase
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={number}
              onChange={() => setNumber(!number)}
              className="accent-blue-500"
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={symbol}
              onChange={() => setSymbol(!symbol)}
              className="accent-blue-500"
            />
            Symbols
          </label>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;