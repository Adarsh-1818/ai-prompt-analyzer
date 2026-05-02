🚀 AI Prompt Analyzer

A SaaS-style AI-powered tool that evaluates, scores, and improves user prompts using OpenAI. Built to demonstrate real-world full-stack development, AI integration, and product thinking.

✨ Live Features
🧠 AI-powered prompt evaluation (OpenAI)
📊 Prompt scoring system (0–10)
💡 Intelligent feedback generation
✍️ Improved prompt rewriting
📜 Prompt history (local storage)
📋 One-click copy of improved prompts
🎨 Modern SaaS-style UI (dark mode, clean UX)

🧱 Tech Stack
Frontend
React (Vite)
JavaScript
CSS (custom SaaS-style UI)

Backend
Node.js
Express.js
OpenAI API

AI
OpenAI API (GPT-4o-mini model)

📸 UI Preview

## 📸 Screenshots

### 🏠 Home Page
![Home](./screenshots/home.png)

### 📊 Result View
![Result](./screenshots/result.png)

### 📜 History Feature
![History](./screenshots/history.png)


⚙️ Project Structure
ai-prompt-analyzer/
│
├── client/                # React frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── styles.css
│   │   └── components/
│
├── server/                # Node backend
│   ├── routes/
│   ├── services/
│   │   └── openaiService.js
│   ├── app.js
│   └── .env
│
└── README.md

🚀 How It Works
User enters a prompt
Backend sends it to OpenAI API
AI returns:
Score (0–10)
Feedback (strengths + improvements)
Improved version of prompt
Frontend displays results in a clean UI
User can copy improved prompt or view history


🧠 Key Features Explained
🔹 Prompt Evaluation

AI analyzes clarity, structure, and effectiveness of prompts.

🔹 Prompt Scoring

Each prompt receives a score based on:

clarity
specificity
structure
usefulness

🔹 Prompt Improvement

AI rewrites prompts to be:

more structured
more specific
more effective

🔹 History System

Stores last 10 prompts using localStorage.

🔹 Copy Feature

One-click copy of improved prompt to clipboard.

🛠️ Setup Instructions
1️⃣ Clone repository
git clone https://github.com/your-username/ai-prompt-analyzer.git
cd ai-prompt-analyzer

2️⃣ Setup backend
cd server
npm install

Create .env file:

OPENAI_API_KEY=your_api_key_here

Run server:

npm run dev

3️⃣ Setup frontend
cd client
npm install
npm run dev

🌐 Environment Variables
Key	Description
OPENAI_API_KEY	API key from OpenAI


📊 Example Output
Input:
Write a blog about AI in healthcare
Output:
Score: 8/10
Feedback:
Add structure
Define audience
Specify focus area

Improved Prompt:
Write a 500-word beginner-friendly blog explaining how AI is used in healthcare, focusing on diagnostic tools and patient care, with real-world examples and a clear structure.


🎯 What I Learned

This project demonstrates:

Full-stack application architecture
REST API development
AI integration with OpenAI
State management in React
UX-focused SaaS design thinking
Real-world product development approach


🚀 Future Improvements
Authentication system (JWT)
Database integration (MongoDB)
Prompt analytics dashboard
Deployment (Vercel + Render)
Rate limiting & user plans
Docker support


👨‍💻 Author

Built by Adarsh

Full-stack Developer
AI Engineering Enthusiast
Focused on building AI-first SaaS products
