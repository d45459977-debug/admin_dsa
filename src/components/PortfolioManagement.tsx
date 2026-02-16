import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Filter, ExternalLink } from 'lucide-react';
import { PortfolioForm } from './PortfolioForm';

export type Category = 'web' | 'iot' | 'industrial' | 'umkm' | 'marketing';

export interface Portfolio {
  id: number;
  title: string;
  client: string;
  category: Category;
  type: string;
  description: string;
  results: Record<string, string>;
  tech: string[]; // kita PASTI-kan jadi array di frontend
  image: string;
  thumbnail: string;
  url?: string;
  created_at: string;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://api.backend.digitalstudioagency.com';
const API_PORTOFOLIO = `${API_BASE}/api/portofolio`;

export function PortfolioManagement() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPortfolio, setEditingPortfolio] = useState<Portfolio | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { value: 'all', label: 'Semua Kategori' },
    { value: 'web', label: 'Web Development' },
    { value: 'iot', label: 'IoT' },
    { value: 'industrial', label: 'Industrial' },
    { value: 'umkm', label: 'UMKM' },
    { value: 'marketing', label: 'Digital Marketing' },
  ];

  // Helper utk normalisasi tech & results dari backend
  const normalizePortfolio = (raw: any): Portfolio => {
    // tech
    let tech: string[] = [];
    if (Array.isArray(raw.tech)) {
      tech = raw.tech.map((t: any) => String(t));
    } else if (typeof raw.tech === 'string' && raw.tech.trim() !== '') {
      // coba parse kalau string JSON
      try {
        const parsed = JSON.parse(raw.tech);
        if (Array.isArray(parsed)) {
          tech = parsed.map((t) => String(t));
        } else {
          tech = [String(raw.tech)];
        }
      } catch {
        // fallback: pisah koma atau jadikan single item
        if (raw.tech.includes(',')) {
          tech = raw.tech.split(',').map((s: string) => s.trim()).filter(Boolean);
        } else {
          tech = [raw.tech];
        }
      }
    }

    // results
    let results: Record<string, string> = {};
    if (raw.results && typeof raw.results === 'object' && !Array.isArray(raw.results)) {
      results = Object.fromEntries(
        Object.entries(raw.results).map(([k, v]) => [k, String(v)])
      );
    } else if (typeof raw.results === 'string') {
      try {
        const parsed = JSON.parse(raw.results);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          results = Object.fromEntries(
            Object.entries(parsed).map(([k, v]) => [k, String(v)])
          );
        }
      } catch {
        // kalau string biasa, bisa di-skip atau simpan sebagai 1 key generic
        results = { info: raw.results };
      }
    }

    return {
      id: Number(raw.id),
      title: raw.title ?? '',
      client: raw.client ?? '',
      category: raw.category as Category,
      type: raw.type ?? '',
      description: raw.description ?? '',
      image: raw.image ?? '',
      thumbnail: raw.thumbnail ?? raw.image ?? '',
      url: raw.url ?? undefined,
      created_at: raw.created_at ?? '',
      tech,
      results,
    };
  };

  // 1. Fetch list
  const fetchPortfolios = async () => {
    try {
      const res = await fetch(API_PORTOFOLIO);

      if (!res.ok) {
        console.error('Failed to fetch portfolios. Status:', res.status);
        return;
      }

      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        const normalized = data.data.map(normalizePortfolio);
        setPortfolios(normalized);
      } else {
        console.error('API error:', data);
      }
    } catch (err) {
      console.error('Failed to fetch portfolios:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolios();
  }, []);

  // 2. Delete
  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus portofolio ini?')) return;

    try {
      const token = localStorage.getItem('admin_token');

      const res = await fetch(`${API_PORTOFOLIO}/${id}`, {
        method: 'DELETE',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      if (!res.ok) {
        console.error('Delete failed. Status:', res.status);
        return;
      }

      setPortfolios((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // 3. Create / Update
  const handleSave = async (portfolio: Portfolio): Promise<void> => {
    const token = localStorage.getItem('admin_token');

    const isEditing = Boolean(editingPortfolio);
    const url = isEditing ? `${API_PORTOFOLIO}/${editingPortfolio!.id}` : API_PORTOFOLIO;
    const method = isEditing ? 'PUT' : 'POST';

    // Saat create, buang id & created_at (backend yang generate)
    let payload: any = portfolio;
    if (!isEditing) {
      const { id, created_at, ...rest } = portfolio as any;
      payload = rest;
    }

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        console.error('Save failed. Status:', res.status);
        return;
      }

      const data = await res.json();

      if (data.success) {
        const normalized = normalizePortfolio(data.data);
        if (isEditing) {
          setPortfolios((prev) =>
            prev.map((p) => (p.id === normalized.id ? normalized : p))
          );
        } else {
          setPortfolios((prev) => [normalized, ...prev]);
        }
      } else {
        console.error('API error on save:', data);
      }
    } catch (err) {
      console.error('Save failed:', err);
    }

    setIsFormOpen(false);
    setEditingPortfolio(null);
  };

  const handleAdd = () => {
    setEditingPortfolio(null);
    setIsFormOpen(true);
  };

  const handleEdit = (portfolio: Portfolio) => {
    setEditingPortfolio(portfolio);
    setIsFormOpen(true);
  };

  // Filter + search
  const filteredPortfolios = portfolios.filter((portfolio) => {
    const matchesSearch =
      portfolio.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portfolio.client.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      filterCategory === 'all' || portfolio.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategoryBadgeColor = (category: string) => {
    const colors = {
      web: 'bg-blue-100 text-blue-700',
      iot: 'bg-purple-100 text-purple-700',
      industrial: 'bg-orange-100 text-orange-700',
      umkm: 'bg-green-100 text-green-700',
      marketing: 'bg-pink-100 text-pink-700',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading data portofolio...</p>
      </div>
    );
  }

  if (isFormOpen) {
    return (
      <PortfolioForm
        portfolio={editingPortfolio}
        onSave={handleSave}
        onCancel={() => {
          setIsFormOpen(false);
          setEditingPortfolio(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-gray-900">Manajemen Portofolio</h2>
          <p className="text-gray-600 mt-1">
            Kelola dan tambahkan project portofolio Digital Studio Agency
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          Tambah Portofolio
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Cari berdasarkan judul atau client..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-gray-400" />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPortfolios.map((portfolio) => {
          // safety ekstra di render (jaga-jaga kalau ada yg lolos)
          const techList = Array.isArray(portfolio.tech)
            ? portfolio.tech
            : portfolio.tech
            ? [String(portfolio.tech as any)]
            : [];

          return (
            <div
              key={portfolio.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video bg-gray-100 relative overflow-hidden">
                <img
                  src={portfolio.thumbnail}
                  alt={portfolio.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute top-4 left-4 px-3 py-1 rounded-full ${getCategoryBadgeColor(
                    portfolio.category
                  )}`}
                >
                  {categories.find((c) => c.value === portfolio.category)?.label}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-1">{portfolio.title}</h3>
                    <p className="text-gray-600">Client: {portfolio.client}</p>
                  </div>
                  {portfolio.url && (
                    <a
                      href={portfolio.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">
                  {portfolio.description}
                </p>

                {/* Results */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 mb-2">Hasil:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(portfolio.results)
                      .slice(0, 2)
                      .map(([key, value]) => (
                        <div key={key}>
                          <p className="text-gray-500 capitalize">
                            {key.replace(/_/g, ' ')}
                          </p>
                          <p className="text-gray-900">{value}</p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Tech */}
                <div className="mb-4">
                  <p className="text-gray-600 mb-2">Teknologi:</p>
                  <div className="flex flex-wrap gap-2">
                    {techList.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleEdit(portfolio)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(portfolio.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPortfolios.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-600">Tidak ada portofolio yang ditemukan</p>
        </div>
      )}
    </div>
  );
}
