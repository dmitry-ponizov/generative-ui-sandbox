import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { provider } from "../providers";
import type { UISpec } from "../schemas/uiSpec";

export type Message = {
  id: number;
  prompt: string;
  spec: UISpec | null;
};

export function useGenerateUI() {
  const [messages, setMessages] = useState<Message[]>([]);

  const mutation = useMutation({
    mutationFn: (prompt: string) => provider.generate(prompt),
    onSuccess: (spec, prompt) => {
      setMessages((prev) => [...prev, { id: Date.now(), prompt, spec }]);
    },
  });

  return {
    messages,
    generate: mutation.mutate,
    retry: () => mutation.variables && mutation.mutate(mutation.variables),
    isPending: mutation.isPending,
    isError: mutation.isError,
  };
}
