"use client";

import { useState } from "react";
import { MessageCircle, Send, User, ThumbsUp } from "lucide-react";

export default function DiscussionPage() {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: "Is placement good in NIT Calicut?",
      answers: ["Yes, CSE placements are strong."],
      likes: 5,
    },
  ]);

  const [newQuestion, setNewQuestion] = useState("");

  const addQuestion = () => {
    if (!newQuestion.trim()) return;

    setQuestions([
      ...questions,
      {
        id: Date.now(),
        question: newQuestion,
        answers: [],
        likes: 0,
      },
    ]);

    setNewQuestion("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-8">
      <h1 className="text-4xl font-bold flex items-center gap-3 mb-8">
        <MessageCircle />
        College Discussion Forum
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <input
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          placeholder="Ask your question..."
          className="border p-3 rounded w-full mb-4"
        />

        <button
          onClick={addQuestion}
          className="bg-blue-600 text-white px-5 py-2 rounded flex items-center gap-2"
        >
          <Send size={18} />
          Post
        </button>
      </div>

      {questions.map((q) => (
        <div key={q.id} className="bg-white shadow-xl rounded-xl p-6 mb-4">
          <div className="flex items-center gap-2">
            <User />
            <h2 className="text-xl font-semibold">{q.question}</h2>
          </div>

          <button className="flex items-center gap-2 mt-3">
            <ThumbsUp size={16} />
            {q.likes}
          </button>

          {q.answers.map((a, i) => (
            <div key={i} className="bg-gray-100 p-3 rounded mt-3">
              {a}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}