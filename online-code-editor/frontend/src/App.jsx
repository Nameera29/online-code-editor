import React, { useState } from "react";
import axios from "axios";

function App() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const runCode = async () => {
    try {
      const response = await axios.post("http://localhost:5000/run", {
        language,
        code,
        input,
      });

      setOutput(response.data.output);
    } catch (error) {
      setOutput("Error connecting to server");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
        backgroundColor: "#1e1e2f",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>Online Code Editor</h1>

      <h3>Select Language</h3>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
        <option value="cpp">C++</option>
      </select>

      <h3>Code</h3>
      <textarea
        rows="10"
        cols="80"
        placeholder="Write your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <br />
      <br />

      <h3>Input</h3>
      <textarea
        rows="5"
        cols="80"
        placeholder="Enter input here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br />
      <br />

      <button
        onClick={runCode}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Run Code
      </button>

      <h3>Output</h3>
      <textarea
        rows="6"
        cols="80"
        value={output}
        readOnly
      />
    </div>
  );
}

export default App;