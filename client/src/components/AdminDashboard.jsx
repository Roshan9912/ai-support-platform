import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminDashboard() {
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch all uploaded documents
  const fetchDocuments = async () => {
    try {
      const res = await api.get('/docs');
      setDocuments(res.data);
    } catch (error) {
      console.error(error);
      alert('Failed to load documents');
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Upload document
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const res = await api.post('/docs/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setDocuments((prev) => [res.data, ...prev]);
      setFile(null);
      alert('Document uploaded successfully');
    } catch (error) {
      console.error(error);
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  // Delete document
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this document?');
    if (!confirmDelete) return;

    try {
      await api.delete(`/docs/${id}`);
      setDocuments((prev) => prev.filter((doc) => doc._id !== id));
    } catch (error) {
      console.error(error);
      alert('Failed to delete document');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

        {/* Upload Section */}
        <form onSubmit={handleUpload} className="mb-6 flex items-center gap-3">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="border p-2 rounded w-full"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            {loading ? 'Uploading...' : 'Upload'}
          </button>
        </form>

        {/* Documents List */}
        <h2 className="text-lg font-semibold mb-2">Uploaded Documents</h2>

        {documents.length === 0 ? (
          <p className="text-gray-500">No documents uploaded yet.</p>
        ) : (
          <ul className="space-y-3">
            {documents.map((doc) => (
              <li
                key={doc._id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div>
                  <p className="font-medium">{doc.fileName}</p>
                  <p className="text-xs text-gray-500">
                    Uploaded on {new Date(doc.createdAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(doc._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
