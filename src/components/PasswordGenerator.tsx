import { useState, useEffect } from 'react';
import { generatePassword, calculateStrength } from '../lib/generator';
import { Copy, RefreshCw, Check } from 'lucide-react';

export default function PasswordGenerator() {
  const [options, setOptions] = useState({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setPassword(generatePassword(options));
    setCopied(false);
  };

  useEffect(() => {
    handleGenerate();
  }, [options]);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = calculateStrength(password);
  const strengthText = ['Weak', 'Fair', 'Good', 'Strong'][strength - 1];
  const strengthColor = ['#ef4444', '#f59e0b', '#10b981', '#059669'][strength - 1];

  return (
    <div className="card space-y-4 fade-in">
      <div className="flex" style={{justifyContent: 'space-between'}}>
        <h2 className="title" style={{fontSize: '1.25rem'}}>Generate Password</h2>
        <div className="flex" style={{gap: '0.5rem', alignItems: 'center'}}>
           <span className="subtitle" style={{color: strengthColor}}>{strengthText}</span>
           <div style={{display: 'flex', gap: '2px'}}>
             {[1, 2, 3, 4].map(i => (
               <div 
                 key={i} 
                 style={{
                   width: '20px', 
                   height: '4px', 
                   borderRadius: '2px',
                   backgroundColor: i <= strength ? strengthColor : 'var(--muted)'
                 }} 
               />
             ))}
           </div>
        </div>
      </div>

      <div className="flex" style={{gap: '0.5rem'}}>
        <input 
          type="text" 
          value={password} 
          readOnly 
          style={{flex: 1, fontSize: '1.25rem', letterSpacing: '0.1em', fontWeight: '500'}}
        />
        <button className="btn btn-secondary" onClick={handleGenerate}>
          <RefreshCw size={18} />
        </button>
        <button className="btn btn-primary" onClick={handleCopy}>
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>

      <div className="grid" style={{gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
        <div className="space-y-4">
          <div className="grid" style={{gap: '0.5rem'}}>
            <div className="flex" style={{justifyContent: 'space-between'}}>
              <label className="subtitle">Length: {options.length}</label>
            </div>
            <input 
              type="range" 
              min="8" 
              max="64" 
              value={options.length}
              onChange={(e) => setOptions({...options, length: parseInt(e.target.value)})}
              style={{width: '100%', accentColor: 'var(--primary)'}}
            />
          </div>
        </div>

        <div className="grid" style={{gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
          <label className="flex subtitle">
            <input 
              type="checkbox" 
              checked={options.uppercase}
              onChange={(e) => setOptions({...options, uppercase: e.target.checked})}
            /> Uppercase
          </label>
          <label className="flex subtitle">
            <input 
              type="checkbox" 
              checked={options.lowercase}
              onChange={(e) => setOptions({...options, lowercase: e.target.checked})}
            /> Lowercase
          </label>
          <label className="flex subtitle">
            <input 
              type="checkbox" 
              checked={options.numbers}
              onChange={(e) => setOptions({...options, numbers: e.target.checked})}
            /> Numbers
          </label>
          <label className="flex subtitle">
            <input 
              type="checkbox" 
              checked={options.symbols}
              onChange={(e) => setOptions({...options, symbols: e.target.checked})}
            /> Symbols
          </label>
        </div>
      </div>
    </div>
  );
}
