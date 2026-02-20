import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const [userShift, setUserShift] = useState(null);

  const handleLogin = (shift) => {
    setUserShift(shift);
  };

  const handleLogout = () => {
    setUserShift(null);
  };

  return (
    <div className="App">
      {!userShift ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard shift={userShift} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
