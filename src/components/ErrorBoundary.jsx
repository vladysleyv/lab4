import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Невідома помилка інтерфейсу'
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary перехопив помилку:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ padding: '40px 16px' }}>
          <div className="card error-boundary-card">
            <h2>⚠️ Виникла помилка під час відображення компонента</h2>
            <p className="field-hint">{this.state.errorMessage}</p>
            <button type="button" className="btn btn-primary" onClick={this.handleReset}>
              Повернутися на головну
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;