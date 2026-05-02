export default function ResultCard({ result }) {
    if (!result) return null;
  
    return (
      <div className="card">
        <h2>Score: {result.score}/10</h2>
  
        <h3>Feedback</h3>
  
        <ul>
          {(result.feedback || []).map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
  
        <h3>Improved Prompt</h3>
        <p>{result.improvedPrompt}</p>
      </div>
    );
  }