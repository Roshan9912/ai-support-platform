import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminPage() {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    api.get('/docs').then(res => setDocs(res.data));
  }, []);

  const upload = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('file', file);
    const res = await api.post('/docs/upload', fd);
    setDocs(prev => [res.data, ...prev]);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Admin Dashboard</h2>

      <form onSubmit={upload} className="mb-4">
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button className="ml-2 bg-green-600 text-white px-3 py-1 rounded">Upload</button>
      </form>

      <ul>
        {docs.map(d => (
          <li key={d._id} className="flex justify-between mb-2">
            <span>{d.fileName}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
