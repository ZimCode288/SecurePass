import { useState } from 'react';
import { Lock } from 'lucide-react';

interface Props {
  onLogin: (pass: string) => boolean;
}

export default function Login({ onLogin }: Props) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(password)) {
      setError('');
    } else {
      setError('Invalid master password');
    }
  };

  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '15vh'}}>
      <div className="card space-y-4">
        <div style={{textAlign: 'center', marginBottom: '1.5rem'}}>
          <Lock size={48} style={{margin: '0 auto 1rem'}} />
          <h2 className="title">Unlock Vault</h2>
          <p className="subtitle">Enter your master password to continue.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid" style={{gap: '0.5rem'}}>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Master Password"
              autoFocus
              required
            />
          </div>
          {error && <p style={{color: 'var(--destructive)', fontSize: '0.75rem'}}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
            Unlock
          </button>
        </form>
      </div>
    </div>
  );
}
