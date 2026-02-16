import { useEffect, useState } from 'react';
import { Plus, Copy, Check, Clock, CheckCircle2, XCircle } from 'lucide-react';

// 🔧 SEMENTARA: lock ke backend yang sudah kamu tes di browser
// const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
const API_BASE = 'https://api.backend.digitalstudioagency.com' as const;

export interface OneTimeLink {
  id: number;
  token: string;
  clientName: string;
  created_at: string;
  expiresAt: string;
  isUsed: boolean;
  usedAt?: string | null;
}

export function OneTimeLinkManagement() {
  const [links, setLinks] = useState<OneTimeLink[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const getAuthHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('admin_token') || ''}`,
  });

  // Helper: URL yang dikirim ke client
  const getLinkUrl = (link: OneTimeLink) =>
    `${window.location.origin}/client/${link.token}`;

  // Load list dari backend
  useEffect(() => {
    const fetchLinks = async () => {
      try {
        setLoading(true);
        setErrorMsg(null);

        const url = `${API_BASE}/api/one-time-links`;
        console.log('API_BASE =', API_BASE);
        console.log('Fetch URL =', url, 'JSON =', JSON.stringify(url));

        const res = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader(),
          },
        });

        const raw = await res.text();
        console.log('Response url:', res.url);
        console.log('Response status:', res.status);
        console.log('Response body:', raw);

        if (!res.ok) {
          throw new Error(`Failed to fetch links (${res.status})`);
        }

        let json: any = null;
        try {
          json = raw ? JSON.parse(raw) : null;
        } catch (e) {
          console.error('JSON parse error for /one-time-links:', e);
        }

        // Backend bisa kirim:
        // 1) [] langsung
        // 2) { data: [] }
        const items: OneTimeLink[] = Array.isArray(json)
          ? json
          : json?.data || [];

        setLinks(items);
      } catch (err: any) {
        console.error('Error loading links:', err);
        setErrorMsg('Gagal memuat data link. Coba refresh halaman.');
      } finally {
        setLoading(false);
      }
    };

    fetchLinks();
  }, []);

  // Create link via API
  const handleCreateLink = async () => {
    if (!newClientName.trim()) return;

    try {
      setErrorMsg(null);

      const url = `${API_BASE}/api/one-time-links`;
      console.log('Create URL =', url);

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify({
          clientName: newClientName.trim(),
          // optional: expiresInDays: 7
        }),
      });

      const raw = await res.text();
      console.log('Create status:', res.status, 'body:', raw);

      if (!res.ok) {
        throw new Error(`Failed to create link (${res.status})`);
      }

      let json: any = null;
      try {
        json = raw ? JSON.parse(raw) : null;
      } catch (e) {
        console.error('JSON parse error for create link:', e);
      }

      // Bisa { data: {...} } atau langsung object
      const newLink: OneTimeLink = json?.data ?? json;

      if (!newLink) {
        throw new Error('Response create link tidak berisi data link');
      }

      setLinks((prev) => [newLink, ...prev]);
      setNewClientName('');
      setIsCreating(false);
    } catch (err: any) {
      console.error('Error creating link:', err);
      setErrorMsg('Gagal membuat link baru. Coba lagi.');
    }
  };

  const handleCopyLink = async (link: OneTimeLink) => {
    const url = getLinkUrl(link);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        setCopiedId(link.id);
        setTimeout(() => setCopiedId(null), 2000);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          const successful = document.execCommand('copy');
          if (successful) {
            setCopiedId(link.id);
            setTimeout(() => setCopiedId(null), 2000);
          } else {
            prompt('Copy link ini:', url);
          }
        } catch (err) {
          prompt('Copy link ini:', url);
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error('Failed to copy:', err);
      prompt('Copy link ini:', url);
    }
  };

  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt) < new Date();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (link: OneTimeLink) => {
    if (link.isUsed) {
      return (
        <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
          <CheckCircle2 className="h-4 w-4" />
          Terpakai
        </div>
      );
    }
    if (isExpired(link.expiresAt)) {
      return (
        <div className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full">
          <XCircle className="h-4 w-4" />
          Kadaluarsa
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full">
        <Clock className="h-4 w-4" />
        Aktif
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-gray-900">Link Sekali Pakai</h2>
          <p className="text-gray-600 mt-1">
            Buat dan kelola link unik untuk client mengisi formulir brief
          </p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          Buat Link Baru
        </button>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-2 text-sm">
          {errorMsg}
        </div>
      )}

      {/* Create Link Form */}
      {isCreating && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Buat Link Sekali Pakai</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Nama Client</label>
              <input
                type="text"
                value={newClientName}
                onChange={(e) => setNewClientName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="PT Maju Jaya"
                autoFocus
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleCreateLink}
                disabled={!newClientName.trim()}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate Link
              </button>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setNewClientName('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Links List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="py-8 text-center text-gray-500">Memuat data link…</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Client</th>
                  <th className="px-6 py-3 text-left text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left text-gray-700">Dibuat</th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Kadaluarsa
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {links.map((link) => (
                  <tr key={link.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="text-gray-900">{link.clientName}</p>
                      {link.usedAt && (
                        <p className="text-gray-500 mt-1">
                          Digunakan: {formatDate(link.usedAt)}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(link)}</td>
                    <td className="px-6 py-4 text-gray-700">
                      {formatDate(link.created_at)}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {formatDate(link.expiresAt)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleCopyLink(link)}
                        disabled={link.isUsed || isExpired(link.expiresAt)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {copiedId === link.id ? (
                          <>
                            <Check className="h-4 w-4" />
                            Tersalin!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Salin Link
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
                {links.length === 0 && !loading && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      Belum ada link yang dibuat
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-blue-900 mb-2">Cara Kerja Link Sekali Pakai:</h4>
        <ul className="text-blue-800 space-y-1 list-disc list-inside">
          <li>Link akan kadaluarsa setelah 7 hari dari pembuatan</li>
          <li>Link hanya bisa digunakan satu kali oleh client</li>
          <li>Setelah formulir dikirim, link otomatis tidak aktif</li>
          <li>Data yang diisi client akan masuk ke menu Pesan Kontak</li>
        </ul>
      </div>
    </div>
  );
}
