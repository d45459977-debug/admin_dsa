import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import type { Portfolio } from './PortfolioManagement';

interface PortfolioFormProps {
  portfolio: Portfolio | null;
  onSave: (portfolio: Portfolio) => void | Promise<void>;
  onCancel: () => void;
}

type FormState = {
  title: string;
  client: string;
  category: string;
  type: string;
  description: string;
  image: string;
  thumbnail: string;
  url: string;
};

export function PortfolioForm({ portfolio, onSave, onCancel }: PortfolioFormProps) {
  const [formData, setFormData] = useState<FormState>({
    title: portfolio?.title || '',
    client: portfolio?.client || '',
    category: portfolio?.category || 'web',
    type: portfolio?.type || '',
    description: portfolio?.description || '',
    image: portfolio?.image || '',
    thumbnail: portfolio?.thumbnail || '',
    url: portfolio?.url || '',
  });

  const [results, setResults] = useState<Array<{ key: string; value: string }>>(
    portfolio?.results
      ? Object.entries(portfolio.results).map(([key, value]) => ({
          key,
          value: String(value),
        }))
      : [{ key: '', value: '' }]
  );

  const [tech, setTech] = useState<string[]>(portfolio?.tech || ['']);

  const categories = [
    { value: 'web', label: 'Web Development' },
    { value: 'iot', label: 'IoT' },
    { value: 'industrial', label: 'Industrial' },
    { value: 'umkm', label: 'UMKM' },
    { value: 'marketing', label: 'Digital Marketing' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // results[] -> results {}
    const resultsObject = results.reduce((acc, { key, value }) => {
      if (key.trim() && value.trim()) {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, string>);

    const techArray = tech.filter((t) => t.trim() !== '');

    // Bentuk objek Portfolio lengkap
    const payload: Portfolio = {
      id: portfolio?.id ?? 0, // untuk create nanti diabaikan di handleSave
      title: formData.title,
      client: formData.client,
      category: formData.category as Portfolio['category'],
      type: formData.type,
      description: formData.description,
      results: resultsObject,
      tech: techArray,
      image: formData.image,
      thumbnail: formData.thumbnail,
      url: formData.url || undefined,
      created_at: portfolio?.created_at ?? '',
    };

    onSave(payload);
  };

  const addResultField = () => setResults([...results, { key: '', value: '' }]);

  const removeResultField = (index: number) =>
    setResults(results.filter((_, i) => i !== index));

  const updateResult = (index: number, field: 'key' | 'value', value: string) => {
    const newResults = [...results];
    newResults[index][field] = value;
    setResults(newResults);
  };

  const addTechField = () => setTech([...tech, '']);

  const removeTechField = (index: number) =>
    setTech(tech.filter((_, i) => i !== index));

  const updateTech = (index: number, value: string) => {
    const newTech = [...tech];
    newTech[index] = value;
    setTech(newTech);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">
            {portfolio ? 'Edit Portofolio' : 'Tambah Portofolio Baru'}
          </h2>
          <p className="text-gray-600 mt-1">
            Lengkapi informasi project untuk ditampilkan di portofolio
          </p>
        </div>
        <button
          onClick={onCancel}
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-gray-200 p-6 space-y-6"
      >
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-2">Judul Project</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Website E-Commerce Fashion UMKM Berkah"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Nama Client</label>
            <input
              type="text"
              value={formData.client}
              onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Kategori</label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-2">Tipe Project</label>
            <input
              type="text"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-2">Deskripsi</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-gray-700">Hasil & Pencapaian</label>
            <button
              type="button"
              onClick={addResultField}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
            >
              <Plus className="h-4 w-4" />
              Tambah
            </button>
          </div>
          <div className="space-y-3">
            {results.map((result, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={result.key}
                  onChange={(e) => updateResult(index, 'key', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="conversion_increase"
                />
                <input
                  type="text"
                  value={result.value}
                  onChange={(e) => updateResult(index, 'value', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="300%"
                />
                {results.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeResultField(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-gray-700">Teknologi Yang Digunakan</label>
            <button
              type="button"
              onClick={addTechField}
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700"
            >
              <Plus className="h-4 w-4" />
              Tambah
            </button>
          </div>
          <div className="space-y-3">
            {tech.map((item, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => updateTech(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="React, Node.js, PostgreSQL, dll"
                />
                {tech.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTechField(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 mb-2">URL Gambar Utama</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/image.jpg"
              required
            />
            {formData.image && (
              <div className="mt-2 aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-gray-700 mb-2">URL Thumbnail</label>
            <input
              type="url"
              value={formData.thumbnail}
              onChange={(e) =>
                setFormData({ ...formData, thumbnail: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/thumbnail.jpg"
              required
            />
            {formData.thumbnail && (
              <div className="mt-2 aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={formData.thumbnail}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* URL Live */}
        <div>
          <label className="block text-gray-700 mb-2">URL Live Project (Opsional)</label>
          <input
            type="url"
            value={formData.url}
            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="https://client-website.com"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {portfolio ? 'Simpan Perubahan' : 'Tambah Portofolio'}
          </button>
        </div>
      </form>
    </div>
  );
}
