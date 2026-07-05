import { Component, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-line bg-white p-5">
          <p className="font-mono text-xs uppercase text-danger">
            render error
          </p>
          <p className="mt-2 text-sm text-stone-600">
            This component failed to render.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
