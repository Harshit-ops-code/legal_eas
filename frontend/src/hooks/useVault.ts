import { useState, useEffect } from 'react';
import { vaultService } from '../services/vaultService';

export const useVault = () => {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const docs = await vaultService.list();
      setDocuments(docs);
    } finally {
      setLoading(false);
    }
  };

  const upload = async (file: File, tags: string[]) => {
    await vaultService.upload(file, tags);
    await fetchDocuments();
  };

  const remove = async (id: string) => {
    await vaultService.delete(id);
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  useEffect(() => { fetchDocuments(); }, []);

  return { documents, loading, upload, remove };
};
