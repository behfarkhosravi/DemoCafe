import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected error',
    };
  }

  handleReset = () => {
    try {
      localStorage.removeItem('atelier_levain_v3');
    } catch {
      // Ignore storage restrictions
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          style={{
            minHeight: '100dvh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            backgroundColor: '#f7f4ee',
            color: '#1f1814',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: '420px',
              width: '100%',
              backgroundColor: '#fffdf9',
              border: '1px solid rgba(31,24,20,0.12)',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <h1 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>
              آتلیه لِوَن · خطای بارگذاری صفحه
            </h1>
            <p style={{ fontSize: '13px', color: '#68594f', marginBottom: '16px' }}>
              لطفاً برای بارگذاری مجدد صفحه، دکمه زیر را بزنید.
            </p>
            <p
              style={{
                fontSize: '11px',
                fontFamily: 'monospace',
                color: '#8e4421',
                marginBottom: '16px',
                wordBreak: 'break-word',
              }}
            >
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              style={{
                backgroundColor: '#a6542c',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 18px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              بارگذاری مجدد / Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
