"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { problems, Problem } from "@/data/problems";
import { ArrowLeft, Send, CheckCircle2, AlertCircle, Loader2, Zap } from "lucide-react";
import Link from "next/link";

type FeedbackState = "idle" | "evaluating" | "done";

export default function ProblemPage() {
  const params = useParams();
  const router = useRouter();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [solution, setSolution] = useState("");
  const [feedbackState, setFeedbackState] = useState<FeedbackState>("idle");
  const [feedback, setFeedback] = useState<{
    score: number;
    strengths: string[];
    improvements: string[];
  } | null>(null);

  useEffect(() => {
    if (params?.id) {
      const p = problems.find((p) => p.id === params.id);
      if (p) setProblem(p);
      else router.push("/");
    }
  }, [params, router]);

  const handleSubmit = () => {
    if (!solution.trim()) return;

    setFeedbackState("evaluating");
    setFeedback(null);

    // Simulate AI API Call delay
    setTimeout(() => {
      // Mock AI Evaluation
      const mockScore = Math.floor(Math.random() * 30) + 65; // 65-94

      const isShort = solution.length < 50;
      const strengths = [];
      const improvements = [];

      if (isShort) {
        improvements.push("Solution is too brief. Please elaborate on your architecture.");
        improvements.push("Missing discussion on database scaling.");
        improvements.push("Did not cover load balancing.");
      } else {
        strengths.push("Good attempt at breaking down the problem.");
        strengths.push("Attempted to address system constraints.");
        improvements.push("Consider adding more detail to database partitioning strategies.");
        improvements.push("How would you handle cache invalidation?");
      }

      setFeedback({
        score: isShort ? Math.max(mockScore - 20, 40) : mockScore,
        strengths,
        improvements
      });
      setFeedbackState("done");
    }, 2500);
  };

  if (!problem) return <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans flex flex-col h-screen overflow-hidden">
      {/* Top Navbar */}
      <nav className="h-14 border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-sm flex-shrink-0 flex items-center px-4 justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Problems
          </Link>
          <div className="h-4 w-px bg-neutral-800"></div>
          <h1 className="font-semibold text-neutral-200">{problem.title}</h1>
        </div>
        <div className="flex items-center gap-3">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-md ${
                problem.difficulty === "Easy" ? "bg-emerald-500/10 text-emerald-400" :
                problem.difficulty === "Medium" ? "bg-amber-500/10 text-amber-400" :
                "bg-rose-500/10 text-rose-400"
            }`}>
                {problem.difficulty}
            </span>
        </div>
      </nav>

      {/* Split Pane Layout */}
      <div className="flex-1 flex overflow-hidden">

        {/* Left Column: Problem Description */}
        <div className="w-1/2 border-r border-neutral-800 bg-neutral-900/30 overflow-y-auto p-6 flex flex-col gap-6">

          <div>
            <h2 className="text-2xl font-bold mb-3">{problem.title}</h2>
            <div className="text-sm text-neutral-400 mb-6 bg-neutral-900 border border-neutral-800 inline-block px-3 py-1 rounded-md">
              {problem.category}
            </div>
          </div>

          <div className="prose prose-invert prose-emerald max-w-none">
            <h3 className="text-lg font-semibold text-neutral-200 border-b border-neutral-800 pb-2 mb-4">Description</h3>
            <p className="text-neutral-300 leading-relaxed">{problem.description}</p>
          </div>

          <div className="prose prose-invert prose-emerald max-w-none mt-4">
            <h3 className="text-lg font-semibold text-neutral-200 border-b border-neutral-800 pb-2 mb-4">Requirements & Constraints</h3>
            <ul className="list-disc pl-5 space-y-2 text-neutral-300">
              {problem.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Editor & Feedback */}
        <div className="w-1/2 flex flex-col bg-neutral-900">

          <div className="flex-1 p-4 flex flex-col">
            <div className="flex justify-between items-center mb-2 px-1">
              <label htmlFor="solution" className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                Architecture Design (Markdown)
              </label>
            </div>
            <textarea
              id="solution"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              disabled={feedbackState === "evaluating"}
              placeholder="1. High-level Architecture...&#10;2. Database Schema...&#10;3. API Design...&#10;4. Scaling strategies..."
              className="flex-1 w-full bg-neutral-950 border border-neutral-800 rounded-lg p-4 text-neutral-200 font-mono text-sm resize-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 focus:outline-none transition-all disabled:opacity-50 shadow-inner"
            />
          </div>

          {/* Action Bar / Feedback Area */}
          <div className="border-t border-neutral-800 bg-neutral-900/80 p-4">

            {feedbackState === "idle" && (
              <div className="flex justify-end">
                <button
                  onClick={handleSubmit}
                  disabled={!solution.trim()}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white font-medium py-2.5 px-6 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Submit for AI Review
                </button>
              </div>
            )}

            {feedbackState === "evaluating" && (
              <div className="flex items-center justify-center gap-3 py-4 text-emerald-500">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-medium animate-pulse">Analyzing architecture, scalability, and design patterns...</span>
              </div>
            )}

            {feedbackState === "done" && feedback && (
              <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    AI Evaluation Report
                  </h3>
                  <div className={`text-2xl font-bold flex flex-col items-end ${
                    feedback.score >= 80 ? "text-emerald-400" :
                    feedback.score >= 60 ? "text-amber-400" : "text-rose-400"
                  }`}>
                    {feedback.score}/100
                    <span className="text-xs font-normal text-neutral-500 uppercase tracking-wide mt-1">Score</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                  {feedback.strengths.length > 0 && (
                    <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-md p-3">
                      <h4 className="font-medium text-emerald-400 mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Strengths
                      </h4>
                      <ul className="list-disc pl-4 space-y-1 text-neutral-300">
                        {feedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  )}

                  {feedback.improvements.length > 0 && (
                    <div className="bg-amber-500/5 border border-amber-500/10 rounded-md p-3">
                      <h4 className="font-medium text-amber-400 mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4" /> Areas for Improvement
                      </h4>
                      <ul className="list-disc pl-4 space-y-1 text-neutral-300">
                        {feedback.improvements.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex justify-end gap-3">
                   <button
                    onClick={() => setFeedbackState("idle")}
                    className="text-sm font-medium text-neutral-400 hover:text-white px-4 py-2 transition-colors"
                  >
                    Edit Solution
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors border border-neutral-700"
                  >
                    Re-evaluate
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
