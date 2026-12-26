export const CodeSnippetCard = () => {
  return (
    <div className="w-full max-w-sm rounded-xl overflow-hidden bg-slate-900 border border-slate-700/50 shadow-2xl font-mono text-sm">
      {/* Mini Window Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/50">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
        </div>
        <span className="text-xs text-slate-400 select-none">developer.config.ts</span>
      </div>

      {/* Code Area */}
      <div className="p-4 text-xs leading-relaxed">
        <pre className="m-0 whitespace-pre-wrap break-words bg-transparent text-slate-300">
          <code>
            <span className="text-slate-500">// developer.config.ts</span>{"\n"}
            <span className="text-violet-300">interface</span>{" "}
            <span className="text-sky-300">Developer</span> {"{\n"}
            {"  "}name: <span className="text-violet-300">string</span>;{"\n"}
            {"  "}role: <span className="text-violet-300">string</span>;{"\n"}
            {"  "}stack: <span className="text-violet-300">string</span>[];{"\n"}
            {"  "}databases: <span className="text-violet-300">string</span>[];{"\n"}
            {"  "}realTime: <span className="text-violet-300">string</span>;{"\n"}
            {"  "}status: <span className="text-violet-300">string</span>;{"\n"}
            {"}\n\n"}
            <span className="text-violet-300">const</span> developer:{" "}
            <span className="text-sky-300">Developer</span> = {"{\n"}
            {"    "}<span className="text-sky-300">"name"</span>:{" "}
            <span className="text-emerald-300">"Dhananjayan"</span>,{"\n"}
            {"    "}<span className="text-sky-300">"role"</span>:{" "}
            <span className="text-emerald-300">"Full-Stack Developer"</span>,{"\n"}
            {"    "}<span className="text-sky-300">"stack"</span>: [{"\n"}
            {"        "}<span className="text-emerald-300">"React"</span>,{"\n"}
            {"        "}<span className="text-emerald-300">"Node.js"</span>,{"\n"}
            {"        "}<span className="text-emerald-300">"Express"</span>{"\n"}
            {"    "}],{"\n"}
            {"    "}<span className="text-sky-300">"databases"</span>: [{"\n"}
            {"        "}<span className="text-emerald-300">"PostgreSQL"</span>,{"\n"}
            {"        "}<span className="text-emerald-300">"MongoDB"</span>{"\n"}
            {"    "}],{"\n"}
            {"    "}<span className="text-sky-300">"realTime"</span>:{" "}
            <span className="text-emerald-300">"Socket.io"</span>,{"\n"}
            {"    "}<span className="text-sky-300">"status"</span>:{" "}
            <span className="text-emerald-300">"Available for Hire"</span>{"\n"}
            {"};"}
          </code>
        </pre>
      </div>
    </div>
  );
};