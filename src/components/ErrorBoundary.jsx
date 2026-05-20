import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#010c22] text-white p-10 text-center">
          <div>
            <h1 className="text-4xl font-black mb-4">Something went wrong.</h1>
            <p className="text-gray-400 mb-8">We're sorry for the inconvenience. Please try refreshing the page or contact support.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-primary-500 rounded-xl font-black hover:bg-primary-600 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
