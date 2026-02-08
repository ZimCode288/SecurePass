import { useState, useEffect } from 'react';
import { getVaultEntries, saveVaultEntries, VaultEntry } from '../lib/store';
import { Plus, Search, Trash2, Edit3, ExternalLink, Copy, Eye, EyeOff } from 'lucide-react';

interface Props {
  masterPassword: string;
}

export default function Vault({ masterPassword }: Props) {
  const [entries, setEntries] = useState<VaultEntry[]>([]);
  const [search, setSearch] = useState('');
  const [editingEntry, setEditingEntry] = useState<VaultEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPassId, setShowPassId] = useState<string | null>(null);

  useEffect(() => {
    setEntries(getVaultEntries(masterPassword));
  }, [masterPassword]);

  const saveEntries = (newEntries: VaultEntry[]) => {
    setEntries(newEntries);
    saveVaultEntries(newEntries, masterPassword);
  };

  const handleAdd = () => {
    setEditingEntry({
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      username: '',
      password: '',
      website: '',
      notes: '',
      updatedAt: Date.now(),
    });
    setIsModalOpen(true);
  };

  const handleEdit = (entry: VaultEntry) => {
    setEditingEntry({ ...entry });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      saveEntries(entries.filter(e => e.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEntry) return;

    const index = entries.findIndex(e => e.id === editingEntry.id);
    const newEntries = [...entries];
    
    const entryToSave = { ...editingEntry, updatedAt: Date.now() };

    if (index > -1) {
      newEntries[index] = entryToSave;
    } else {
      newEntries.unshift(entryToSave);
    }

    saveEntries(newEntries);
    setIsModalOpen(false);
    setEditingEntry(null);
  };

  const filteredEntries = entries.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.website.toLowerCase().includes(search.toLowerCase())
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-4 fade-in">
      <div className="flex" style={{justifyContent: 'space-between'}}>
        <div className="flex" style={{flex: 1, maxWidth: '400px', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius)', padding: '0 0.75rem', border: '1px solid var(--border)'}}>
          <Search size={18} className="subtitle" />
          <input 
            type="text" 
            placeholder="Search vault..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{border: 'none', backgroundColor: 'transparent', width: '100%'}}
          />
        </div>
        <button className="btn btn-primary" onClick={handleAdd}>
          <Plus size={18} style={{marginRight: '8px'}} /> Add Entry
        </button>
      </div>

      <div className="grid" style={{gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem'}}>
        {filteredEntries.map(entry => (
          <div key={entry.id} className="card" style={{padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
            <div className="flex" style={{justifyContent: 'space-between', alignItems: 'flex-start'}}>
              <div>
                <h3 style={{fontSize: '1rem', fontWeight: '600'}}>{entry.title}</h3>
                <p className="subtitle" style={{fontSize: '0.75rem'}}>{entry.website || 'No website'}</p>
              </div>
              <div className="flex" style={{gap: '0.25rem'}}>
                <button className="btn btn-ghost" style={{height: '2rem', padding: '0 0.5rem'}} onClick={() => handleEdit(entry)}>
                  <Edit3 size={14} />
                </button>
                <button className="btn btn-ghost" style={{height: '2rem', padding: '0 0.5rem', color: 'var(--destructive)'}} onClick={() => handleDelete(entry.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <div className="space-y-4" style={{marginTop: '0.5rem'}}>
              <div className="grid" style={{gap: '0.25rem'}}>
                <label className="subtitle" style={{fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Username</label>
                <div className="flex" style={{justifyContent: 'space-between'}}>
                  <span style={{fontSize: '0.875rem'}}>{entry.username || '—'}</span>
                  {entry.username && <button onClick={() => copyToClipboard(entry.username)} className="btn btn-ghost" style={{height: '1.5rem', width: '1.5rem', padding: 0}}><Copy size={12}/></button>}
                </div>
              </div>

              <div className="grid" style={{gap: '0.25rem'}}>
                <label className="subtitle" style={{fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Password</label>
                <div className="flex" style={{justifyContent: 'space-between'}}>
                  <span style={{fontSize: '0.875rem', fontFamily: 'monospace'}}>
                    {showPassId === entry.id ? entry.password : '••••••••••••'}
                  </span>
                  <div className="flex" style={{gap: '0.25rem'}}>
                    <button onClick={() => setShowPassId(showPassId === entry.id ? null : entry.id)} className="btn btn-ghost" style={{height: '1.5rem', width: '1.5rem', padding: 0}}>
                      {showPassId === entry.id ? <EyeOff size={12}/> : <Eye size={12}/>}
                    </button>
                    <button onClick={() => copyToClipboard(entry.password)} className="btn btn-ghost" style={{height: '1.5rem', width: '1.5rem', padding: 0}}><Copy size={12}/></button>
                  </div>
                </div>
              </div>
            </div>

            {entry.website && (
              <a 
                href={entry.website.startsWith('http') ? entry.website : `https://${entry.website}`} 
                target="_blank" 
                rel="noreferrer"
                className="btn btn-secondary" 
                style={{marginTop: '0.5rem', width: '100%', fontSize: '0.75rem', height: '2rem'}}
              >
                <ExternalLink size={12} style={{marginRight: '6px'}} /> Visit Website
              </a>
            )}
          </div>
        ))}

        {filteredEntries.length === 0 && (
          <div className="card" style={{gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem'}}>
            <p className="subtitle">No entries found. Start by adding a new one.</p>
          </div>
        )}
      </div>

      {isModalOpen && editingEntry && (
        <div style={{position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '1rem'}}>
          <div className="card" style={{width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto'}}>
            <h2 className="title" style={{marginBottom: '1.5rem'}}>{editingEntry.id ? 'Edit Entry' : 'Add Entry'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid" style={{gap: '0.5rem'}}>
                <label className="subtitle">Title</label>
                <input required value={editingEntry.title} onChange={e => setEditingEntry({...editingEntry, title: e.target.value})} placeholder="e.g. Google, GitHub" />
              </div>
              <div className="grid" style={{gap: '0.5rem'}}>
                <label className="subtitle">Website URL</label>
                <input value={editingEntry.website} onChange={e => setEditingEntry({...editingEntry, website: e.target.value})} placeholder="https://..." />
              </div>
              <div className="grid" style={{gap: '0.5rem'}}>
                <label className="subtitle">Username / Email</label>
                <input value={editingEntry.username} onChange={e => setEditingEntry({...editingEntry, username: e.target.value})} placeholder="user@example.com" />
              </div>
              <div className="grid" style={{gap: '0.5rem'}}>
                <label className="subtitle">Password</label>
                <div className="flex" style={{gap: '0.5rem'}}>
                  <input type="text" required value={editingEntry.password} onChange={e => setEditingEntry({...editingEntry, password: e.target.value})} style={{flex: 1}} />
                </div>
              </div>
              <div className="grid" style={{gap: '0.5rem'}}>
                <label className="subtitle">Notes</label>
                <textarea rows={3} value={editingEntry.notes} onChange={e => setEditingEntry({...editingEntry, notes: e.target.value})} style={{backgroundColor: 'var(--secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', color: 'var(--fg)', padding: '0.5rem'}} />
              </div>
              
              <div className="flex" style={{justifyContent: 'flex-end', marginTop: '1rem'}}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
