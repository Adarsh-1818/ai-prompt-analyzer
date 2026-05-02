import { useState } from "react";

export default function PromptInput({ onAnalyze }) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = () => {
    if (!prompt) return;
    onAnalyze(prompt);
  };

  return (
    <div>
      <textarea
        placeholder="Enter your prompt..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button onClick={handleSubmit}>Analyze</button>
    </div>
  );
}