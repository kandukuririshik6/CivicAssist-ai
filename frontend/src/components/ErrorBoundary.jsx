import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally omit raw error stacks from user-facing UI.
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-boundary-page" role="alert">
          <section className="error-boundary-card">
            <span className="eyebrow eyebrow-coral">CivicAssist AI</span>
            <h1 className="error-boundary-title">Something went wrong</h1>
            <p className="error-boundary-body">
              The interface ran into an unexpected error. You can retry loading
              this view or refresh the page to continue.
            </p>
            <div className="error-boundary-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={this.handleRetry}
              >
                Try Again
              </button>
              <button
                type="button"
                className="btn btn-ghost-light btn-sm"
                onClick={this.handleReload}
              >
                Reload Page
              </button>
            </div>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
