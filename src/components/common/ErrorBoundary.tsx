import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div
            style={{
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#0a0f1a',
              color: '#e2e8f0',
              fontFamily: "'Inter', sans-serif",
              padding: '2rem',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '2rem',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #00f0ff, #7b2ff7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Algo salió mal
            </h2>
            <p style={{ color: '#94a3b8', maxWidth: '400px', marginBottom: '2rem' }}>
              La experiencia 3D encontró un error. Tu navegador podría no soportar
              WebGL o algo inesperado ocurrió.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '0.75rem 2rem',
                background: 'transparent',
                border: '1px solid rgba(0,240,255,0.4)',
                borderRadius: '50px',
                color: '#00f0ff',
                cursor: 'pointer',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.9rem',
              }}
            >
              Recargar página
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
