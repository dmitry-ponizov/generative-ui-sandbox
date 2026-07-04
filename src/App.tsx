import { useState } from "react";
import { useGenerateUI } from "./hooks/useGenerateUI";
import { Header } from "./components/Header";
import { EmptyState } from "./components/EmptyState";
import { MessageList } from "./components/MessageList";
import { PromptInput } from "./components/PromptInput";
import { isLive } from "./providers";

export default function App() {
  const [input, setInput] = useState("");
  const { messages, generate, retry, isPending, isError } = useGenerateUI();

  const handleSubmit = () => {
    if (!input.trim()) return;
    generate(input);
    setInput("");
  };

  return (
    <div className="flex h-screen flex-col bg-paper text-ink">
      <Header isLive={isLive} />

      <main className="dot-grid flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          {messages.length === 0 && <EmptyState onPick={setInput} />}
          <MessageList
            messages={messages}
            isPending={isPending}
            isError={isError}
            onRetry={retry}
          />
        </div>
      </main>

      <PromptInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        disabled={isPending}
      />
    </div>
  );
}
