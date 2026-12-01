/**
 * Tab 6 — Test. A private sandbox chat; nothing is sent to guests. The
 * conversation survives switching tabs for the browser session.
 */
import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import TestChat from "../TestChat";

const CHAT_KEY = "botlify.testAi.chat";

function loadChat() {
  try {
    const list = JSON.parse(window.sessionStorage.getItem(CHAT_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export default function TestTab({ onTeach }) {
  const [messages, setMessages] = useState(loadChat);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-60)));
    } catch {
      /* storage unavailable */
    }
  }, [messages]);

  return (
    <div className="mx-auto max-w-4xl">
      <p className="mb-3 flex items-center gap-2 text-[13px] text-neutral-500">
        <ShieldCheck className="h-4 w-4 text-emerald-600" /> Write like a guest. Nothing is sent to anyone.
      </p>
      <TestChat messages={messages} setMessages={setMessages} onTeach={onTeach} className="h-[calc(100dvh-320px)] min-h-[380px]" />
    </div>
  );
}
