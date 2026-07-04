import { MessageItem } from "./MessageItem";
import type { Message } from "../hooks/useGenerateUI";

type Props = {
  messages: Message[];
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function MessageList({ messages, isPending, isError, onRetry }: Readonly<Props>) {
  return (
    <>
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}

      {isPending && (
        <p className="self-center font-mono text-xs uppercase text-stone-400">
          generating…
        </p>
      )}

      {isError && (
        <div className="flex flex-col items-center gap-2 self-center">
          <p className="font-mono text-xs uppercase text-danger">
            generation failed
          </p>
          <button
            onClick={onRetry}
            className="rounded-md border border-line px-3 py-1.5 text-sm text-stone-600 hover:bg-paper"
          >
            Retry
          </button>
        </div>
      )}
    </>
  );
}
