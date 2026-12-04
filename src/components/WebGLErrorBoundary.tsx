import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  label?: string;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to metallic CSS stage without crashing the page
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex h-full w-full items-center justify-center"
          aria-label={this.props.label || '3D Fallback Stage'}
        >
          <div className="h-44 w-44 rounded-full border border-white/15 bg-gradient-to-br from-[#397BFF]/25 via-white/10 to-[#8957FF]/25 blur-xl" />
        </div>
      );
    }
    return this.props.children;
  }
}
