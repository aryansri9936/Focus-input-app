import { useRef, useState } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.style.backgroundColor = "#e0f2fe"; // light blue
      setFocused(true);
    }
  };

  return (
    <div className="container">
      <h1>Focus Input Example</h1>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus me"
        className="input-box"
      />
      <button onClick={handleFocus}>Focus Input</button>
      {focused && <p className="message">Focused!</p>}
    </div>
  );
}

export default App;
