import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import logoImage from 'figma:asset/36de525d66e8a307ae37c096e5c4a6c29c2434c6.png';

interface ClientFormPageProps {
  token: string;
}

export function ClientFormPage({ token }: ClientFormPageProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'web',
    budget: '',
    message: '',
  });

  const services = [
    { value: 'web', label: 'Web Development' },
    { value: 'iot', label: 'IoT Solutions' },
    { value: 'industrial', label: 'Industrial Automation' },
    { value: 'umkm', label: 'Solusi UMKM' },
    { value: 'marketing', label: 'Digital Marketing' },
  ];

  const budgetRanges = [
    { value: '< 10jt', label: 'Di bawah Rp 10 juta' },
    { value: '10-25jt', label: 'Rp 10 - 25 juta' },
    { value: '25-50jt', label: 'Rp 25 - 50 juta' },
    { value: '50-100jt', label: 'Rp 50 - 100 juta' },
    { value: '> 100jt', label: 'Di atas Rp 100 juta' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50 px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-gray-900 mb-3">Terima Kasih!</h2>
            <p className="text-gray-600 mb-6">
              Formulir Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda dalam 1x24 jam.
            </p>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-blue-800">
                Anda akan dihubungi melalui email atau WhatsApp yang telah Anda berikan.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4 p-3 shadow-lg border border-gray-100">
            <img src={logoImage} alt="Digital Studio Agency" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-gray-900 mb-2">Digital Studio Agency</h1>
          <p className="text-gray-600">
            Ceritakan kebutuhan project Anda kepada kami
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="md:col-span-2">
              <label htmlFor="name" className="block text-gray-700 mb-2">
                Nama Lengkap / Perusahaan <span className="text-red-600">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="PT Maju Jaya"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">
                Email <span className="text-red-600">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="email@perusahaan.com"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-gray-700 mb-2">
                Nomor WhatsApp <span className="text-red-600">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="081234567890"
                required
              />
            </div>

            {/* Service */}
            <div>
              <label htmlFor="service" className="block text-gray-700 mb-2">
                Jenis Layanan <span className="text-red-600">*</span>
              </label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {services.map(service => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div>
              <label htmlFor="budget" className="block text-gray-700 mb-2">
                Rentang Anggaran <span className="text-red-600">*</span>
              </label>
              <select
                id="budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Pilih rentang anggaran</option>
                {budgetRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label htmlFor="message" className="block text-gray-700 mb-2">
                Pesan / Brief Project <span className="text-red-600">*</span>
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ceritakan kebutuhan project Anda secara detail..."
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Send className="h-5 w-5" />
            Kirim Formulir
          </button>

          {/* Privacy Note */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-600">
              Data Anda akan kami jaga kerahasiaannya dan hanya digunakan untuk keperluan komunikasi terkait project.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}