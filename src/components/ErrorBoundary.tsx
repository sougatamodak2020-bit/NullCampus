import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  name?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`ErrorBoundary caught an error in section "${this.props.name || "Unknown"}":`, error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 border border-white/5 bg-charcoal/20 backdrop-blur-3xl relative overflow-hidden text-center select-none" id="error-boundary-fallback">
          <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full animate-pulse pointer-events-none" />
          <div className="relative max-w-md mx-auto z-10 flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold animate-pulse">
              ⚠️
            </div>
            <h3 className="font-serif text-lg text-cream">Decoupled Rendering Engine</h3>
            <p className="text-[10px] uppercase tracking-widest text-cream/40 leading-relaxed font-mono">
              The 3D environment was gracefully suspended to ensure continuous canvas stability.
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="mt-2 text-[9px] uppercase tracking-[0.2em] text-gold font-bold hover:underline transition-all"
            >
              Re-establish Protocol
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
