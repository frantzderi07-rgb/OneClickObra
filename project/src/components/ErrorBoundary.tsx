import { Component, ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message ?? 'Ocorreu um erro inesperado na OneClickObra.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('OneClickObra ErrorBoundary captured:', error, errorInfo.componentStack);
  }

  retry = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F7F5F0] text-slate-900 p-6">
          <div className="max-w-md text-center rounded-2xl border border-stone-200 bg-[#FFFFFF] p-8 shadow-sm">
            <h2 className="text-xl font-bold text-navy-900 mb-2">Ops, algo deu errado.</h2>
            <p className="text-sm text-slate-600 mb-6">{this.state.errorMessage}</p>
            <button type="button" onClick={this.retry} className="btn-primary">
              Recarregar a página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
