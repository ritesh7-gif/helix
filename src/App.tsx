import React, { useState } from 'react';
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'signup'>('login');

  if (currentPage === 'signup') {
    return <Signup onNavigateToLogin={() => setCurrentPage('login')} />;
  }

  return <Login onNavigateToSignup={() => setCurrentPage('signup')} />;
}

export default App;
