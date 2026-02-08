import { useState, useEffect } from 'react';
import { isVaultSetup, verifyMasterPassword, setupMasterPassword } from './lib/store';
import PasswordGenerator from './components/PasswordGenerator';
import Vault from './components/Vault';
import SetupVault from './components/SetupVault';
import Login from './components/Login';
import { Shield, Lock, Key, RefreshCw } from 'lucide-react';

function App() {
  const [isSetup, setIsSetup] = useState(isVaultSetup());
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [masterPassword, setMasterPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'generator' | 'vault'>('generator');

  const handleSetup = (pass: string) => {
    setupMasterPassword(pass);
    setIsSetup(true);
    setMasterPassword(pass);
    setIsAuthenticated(true);
  };

  const handleLogin = (pass: string) => {
    if (verifyMasterPassword(pass)) {
      setMasterPassword(pass);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setMasterPassword('');
    setIsAuthenticated(false);
  };

  if (!isSetup) {
    return <SetupVault onSetup={handleSetup} />;
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="container fade-in">
      <header className="header">
        <div className="flex">
          <Shield className="text-primary" size={28} />
          <div>
            <h1 className="title">SecurePass</h1>
            <p className="subtitle">Enterprise Grade Password Security</p>
          </div>
        </div>
        <div className="flex">
          <button 
            className={`btn ${activeTab === 'generator' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('generator')}
          >
            <RefreshCw size={16} className="mr-2" style={{marginRight: '8px'}} />
            Generator
          </button>
          <button 
            className={`btn ${activeTab === 'vault' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('vault')}
          >
            <Lock size={16} className="mr-2" style={{marginRight: '8px'}} />
            Vault
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main>
        {activeTab === 'generator' ? (
          <PasswordGenerator />
        ) : (
          <Vault masterPassword={masterPassword} />
        )}
      </main>
    </div>
  );
}

export default App;
