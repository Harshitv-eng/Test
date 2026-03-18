import Link from "next/link";
import { problems } from "@/data/problems";
import { CheckCircle2, ChevronRight, Activity, Zap, Cpu } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">
      <nav className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Cpu className="text-emerald-500 w-6 h-6" />
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                SystemPrep
              </span>
            </div>
            <div className="flex space-x-4">
              <span className="text-sm font-medium text-neutral-400 hover:text-white cursor-pointer transition-colors">Problems</span>
              <span className="text-sm font-medium text-neutral-400 hover:text-white cursor-pointer transition-colors">Mock Interview</span>
              <span className="text-sm font-medium text-neutral-400 hover:text-white cursor-pointer transition-colors">Progress</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Master System Design
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl">
            Practice scalable architecture, distributed systems, and object-oriented design with AI-powered feedback. Ace your FAANG interviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col gap-2 shadow-sm">
             <div className="flex items-center gap-2 text-emerald-400 mb-2">
               <Activity className="w-5 h-5" />
               <h3 className="font-semibold">Active Practice</h3>
             </div>
             <p className="text-neutral-400 text-sm">Don't just read. Design real systems iteratively to build muscle memory.</p>
           </div>
           <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col gap-2 shadow-sm">
             <div className="flex items-center gap-2 text-blue-400 mb-2">
               <Zap className="w-5 h-5" />
               <h3 className="font-semibold">AI Evaluation</h3>
             </div>
             <p className="text-neutral-400 text-sm">Get instant, detailed feedback on your architectural choices and trade-offs.</p>
           </div>
           <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col gap-2 shadow-sm">
             <div className="flex items-center gap-2 text-purple-400 mb-2">
               <CheckCircle2 className="w-5 h-5" />
               <h3 className="font-semibold">Structured Path</h3>
             </div>
             <p className="text-neutral-400 text-sm">Follow a curated list of top interview questions asked by major tech companies.</p>
           </div>
        </div>

        <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden shadow-lg">
          <div className="px-6 py-5 border-b border-neutral-800 flex justify-between items-center bg-neutral-800/50">
            <h2 className="text-lg font-semibold text-white">Problem List</h2>
            <div className="text-sm text-neutral-400">{problems.length} problems available</div>
          </div>
          <div className="divide-y divide-neutral-800/50">
            {problems.map((problem, idx) => (
              <Link
                key={problem.id}
                href={`/problem/${problem.id}`}
                className="block hover:bg-neutral-800/40 transition-colors group"
              >
                <div className="px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-500 font-medium text-sm group-hover:bg-neutral-700 transition-colors">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-neutral-200 group-hover:text-emerald-400 transition-colors">
                        {problem.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          problem.difficulty === "Easy" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                          problem.difficulty === "Medium" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                          "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                        }`}>
                          {problem.difficulty}
                        </span>
                        <span className="text-xs text-neutral-500 font-medium tracking-wide uppercase">
                          {problem.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-600 group-hover:text-emerald-400 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
