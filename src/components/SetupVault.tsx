import { useState } from 'react';
import { Shield } from 'lucide-react';

interface Props {
  onSetup: (pass: string) => void;
}

export default function SetupVault({ onSetup }: Props) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    onSetup(password);
  };

  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '10vh'}}>
      <div className="card space-y-4">
        <div style={{textAlign: 'center', marginBottom: '1.5rem'}}>
          <Shield size={48} style={{margin: '0 auto 1rem'}} />
          <h2 className="title">Setup SecurePass</h2>
          <p className="subtitle">Create a master password to encrypt your vault.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid" style={{gap: '0.5rem'}}>
            <label className="subtitle">Master Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <div className="grid" style={{gap: '0.5rem'}}>
            <label className="subtitle">Confirm Password</label>
            <input 
              type="password" 
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p style={{color: 'var(--destructive)', fontSize: '0.75rem'}}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
            Create Vault
          </button>
        </form>
        <p className="subtitle" style={{fontSize: '0.75rem', textAlign: 'center'}}>
          Warning: If you lose this password, your data cannot be recovered.
        </p>
      </div>
    </div>
  );
}
