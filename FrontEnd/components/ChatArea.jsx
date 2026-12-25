"use client";
import { useState } from "react";
import { Bot, User } from "lucide-react";
import { useSelector } from "react-redux";

export default function ChatArea() {
  const messages = useSelector((state) => state.chat.messages) || [];
  const [query, setQuery] = useState("");
  const visible = messages.filter(m => String(m.text ?? "").toLowerCase().includes(query.trim().toLowerCase()));

  function save() {
    const text = messages.map(m => (m.type === "user" ? "You" : "Ollama") + ": " + m.text).join("\n\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"}));
    link.download = "conversation.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 3000);
  }

  return (
    <div className="flex flex-col space-y-4">
      <div className="sticky top-0 z-10 flex flex-wrap gap-3 items-center rounded-2xl bg-slate-900 p-4 text-white">
        <strong>Ollama Chat</strong>
        <input type="search" aria-label="Find messages" placeholder="Find messages"
          className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2"
          value={query} onChange={e => setQuery(e.target.value)}/>
        <button type="button" className="rounded-lg bg-blue-600 px-4 py-2 disabled:opacity-50"
          disabled={!messages.length} onClick={save}>Export chat</button>
      </div>
      {!messages.length ? <p className="text-white">Start a conversation</p> :
        !visible.length && <p className="text-slate-300">No matches. <button className="underline" type="button"
          onClick={() => setQuery("")}>Clear search</button></p>}
      {visible.map((msg,index) => (
        <div data-message
          key={index}
          className={`flex items-start space-x-3 ${
            msg.type === "user" ? "justify-end" : "justify-start"
          }`}
        >
          {["ai", "assistant"].includes(msg.type) && <Bot className="text-white h-8 w-8" />}

          <div
            className={`max-w-[75%] px-4 py-3 text-white rounded-2xl whitespace-pre-wrap break-words ${
              msg.type === "user"
                ? "bg-blue-600 rounded-br-none"
                : "bg-gray-700 rounded-bl-none"
            }`}
          >
            {msg.text}
          </div>

          {msg.type === "user" && <User className="text-white h-8 w-8" />}
        </div>
      ))}
    </div>
  );
}
