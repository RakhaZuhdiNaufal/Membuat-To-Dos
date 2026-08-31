import React, { useState } from 'react';
import { useAuthStore } from './store/useAuthStore';
import WelcomeScreen from './screens/WelcomeScreen';
import TodoScreen from './screens/TodoScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

export default function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  if (!hasSeenWelcome) {
    return <WelcomeScreen onGetStarted={() => setHasSeenWelcome(true)} />;
  }

  if (!isAuthenticated) {
    if (authMode === 'register') {
      return <RegisterScreen onNavigateToLogin={() => setAuthMode('login')} />;
    }
    return <LoginScreen onNavigateToRegister={() => setAuthMode('register')} />;
  }

  return <TodoScreen />;
}
