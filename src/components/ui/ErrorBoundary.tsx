import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from './Button';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = 'An unexpected error occurred while rendering this section.';
    try {
      const parsed = JSON.parse(error.message) as { operationType?: string; path?: string };
      if (parsed && parsed.operationType) {
        readable = `Access to ${parsed.path || 'requested data'} was denied (${parsed.operationType}).`;
      }
    } catch {
      readable = error.message || readable;
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('UI ErrorBoundary caught error:', error, info);
  }

  private handleReload = (): void => {
    this.setState({ hasError: false, message: '' });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-20 max-w-lg rounded-sm border border-[#263C45] bg-[#101B19] p-8 text-[#E9E7DF]"
        >
          <h2 className="font-display text-2xl font-normal">Something interrupted this view</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E9E7DF]/80">{this.state.message}</p>
          <div className="mt-6">
            <Button variant="outlineLight" size="sm" onClick={this.handleReload}>
              Try again
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
