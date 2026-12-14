import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Unhandled UI error", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">Something went wrong</h1>
        <p className="max-w-md text-sm text-muted">
          An unexpected error occurred. Your cart and wishlist are safe in local storage.
        </p>
        <button
          onClick={() => {
            this.setState({ error: null });
            window.location.hash = "#/";
          }}
          className="cursor-pointer rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white"
        >
          Back to home
        </button>
      </div>
    );
  }
}
