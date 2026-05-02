import { useState, useEffect } from "react";
import { analyzePrompt } from "./api";
import "./styles.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load history
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(saved);
  }, []);

  const saveToHistory = (item) => {
    const updated = [item, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem("history", JSON.stringify(updated));
  };

  const handleAnalyze = async () => {
    if (!prompt) return;

    setLoading(true);
    const data = await analyzePrompt(prompt);
    setResult(data);
    saveToHistory({ prompt, ...data });
    setLoading(false);
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  const loadFromHistory = (item) => {
    setPrompt(item.prompt);
    setResult(item);
  };

  return (
    <div className="container">

      <div className="header">🚀 AI Prompt Analyzer</div>
      <div className="subtext">Evaluate and improve your prompts instantly</div>

      {/* INPUT */}
      <div className="card">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your prompt..."
        />
        <button onClick={handleAnalyze}>
          {loading ? "Analyzing..." : "Analyze Prompt"}
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div className="card">
          <h3>
            Score: {result.score}/10
            <span className="badge">AI</span>
          </h3>

          <h4>Feedback</h4>
          <ul>
            {result.feedback?.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>

          <h4>
            Improved Prompt
            <button
              className="copy-btn"
              onClick={() => copyText(result.improvedPrompt)}
            >
              Copy
            </button>
          </h4>

          <p>{result.improvedPrompt}</p>
        </div>
      )}

      {/* HISTORY */}
      <div className="card">
        <h3>📜 History</h3>

        {history.length === 0 && <p>No history yet</p>}

        {history.map((h, i) => (
          <div
            key={i}
            className="history-item"
            onClick={() => loadFromHistory(h)}
          >
            <b>{h.prompt.slice(0, 40)}...</b>
            <div>Score: {h.score}/10</div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;