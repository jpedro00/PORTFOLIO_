import { Component, type ErrorInfo, type ReactNode } from 'react';
import { SceneFallback } from './SceneFallback';

export class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('MERIDIAN 3D fallback activated', error, info.componentStack);
  }

  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children;
  }
}
