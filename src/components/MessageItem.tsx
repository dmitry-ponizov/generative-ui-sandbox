import { DynamicRenderer } from "./DynamicRenderer";
import { ErrorBoundary } from "./ErrorBoundary";
import { FallbackCard } from "./FallbackCard";
import type { Message } from "../hooks/useGenerateUI";

export function MessageItem({ message }: Readonly<{ message: Message }>) {
  return (
    <div className="flex flex-col gap-2">
      <p className="self-end rounded-md bg-blueprint px-3 py-2 text-sm text-white">
        {message.prompt}
      </p>
      {message.spec ? (
        <ErrorBoundary>
          <DynamicRenderer spec={message.spec} />
        </ErrorBoundary>
      ) : (
        <FallbackCard message="Couldn't map that to a component. Try rephrasing." />
      )}
    </div>
  );
}
