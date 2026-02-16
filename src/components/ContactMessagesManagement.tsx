import { useState, useEffect } from 'react';
import { Search, Filter, MessageSquare, Phone, Mail, ExternalLink } from 'lucide-react';

const RAW_API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://api.backend.digitalstudioagency.com';

// pastikan selalu ada `/api` di belakang, entah env kamu sudah pakai atau belum
const API_BASE_URL = RAW_API_BASE_URL.endsWith('/api')
  ? RAW_API_BASE_URL
  : `${RAW_API_BASE_URL}/api`;

export interface ContactMessage {
  id: number; // dari DB (INT)
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  status: 'new' | 'in_progress' | 'done';
  created_at: string;
}

export function ContactMessagesManagement() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'Semua Status' },
    { value: 'new', label: 'Baru' },
    { value: 'in_progress', label: 'Dalam Progress' },
    { value: 'done', label: 'Selesai' },
  ];

  // --- Fetch dari backend ---
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setIsLoading(true);

        // hasil akhirnya: .../api/contact
        const res = await fetch(`${API_BASE_URL}/contact`);
        if (!res.ok) {
          throw new Error('Failed to fetch contact messages');
        }

        const data: ContactMessage[] = await res.json();
        setMessages(data);
      } catch (err) {
        console.error('Error fetching contact messages:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const getStatusBadge = (status: string) => {
    const styles = {
      new: 'bg-blue-100 text-blue-700',
      in_progress: 'bg-yellow-100 text-yellow-700',
      done: 'bg-green-100 text-green-700',
    } as const;
    const labels = {
      new: 'Baru',
      in_progress: 'Dalam Progress',
      done: 'Selesai',
    } as const;
    return (
      <span className={`px-3 py-1 rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const handleStatusChange = async (
    messageId: number,
    newStatus: ContactMessage['status']
  ) => {
    try {
      // optimistic update
      setMessages(prev =>
        prev.map(msg =>
          msg.id === messageId ? { ...msg, status: newStatus } : msg
        )
      );
      if (selectedMessage?.id === messageId) {
        setSelectedMessage({ ...selectedMessage, status: newStatus });
      }

      // PATCH ke .../api/contact/:id/status
      const res = await fetch(`${API_BASE_URL}/contact/${messageId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error('Failed to update status');
      }

      // kalau mau sync lagi:
      // const updated = await res.json();
      // setMessages(prev =>
      //   prev.map(msg => (msg.id === updated.id ? updated : msg))
      // );
    } catch (err) {
      console.error('Error updating status:', err);
      // TODO: rollback kalau perlu
    }
  };

  const formatWhatsAppNumber = (phone: string) => {
    let cleaned = phone.replace(/\D/g, '');

    if (cleaned.startsWith('0')) {
      cleaned = '62' + cleaned.substring(1);
    } else if (!cleaned.startsWith('62')) {
      cleaned = '62' + cleaned;
    }

    return cleaned;
  };

  const openWhatsApp = (phone: string, name: string) => {
    const formattedNumber = formatWhatsAppNumber(phone);
    const message = encodeURIComponent(
      `Halo ${name}, terima kasih telah menghubungi Digital Studio Agency. Kami ingin mendiskusikan kebutuhan project Anda.`
    );
    window.open(`https://wa.me/${formattedNumber}?text=${message}`, '_blank');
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

  const filteredMessages = messages.filter(message => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      message.name.toLowerCase().includes(q) ||
      message.email.toLowerCase().includes(q) ||
      message.service.toLowerCase().includes(q);
    const matchesStatus = filterStatus === 'all' || message.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: messages.length,
    new: messages.filter(m => m.status === 'new').length,
    in_progress: messages.filter(m => m.status === 'in_progress').length,
    done: messages.filter(m => m.status === 'done').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Pesan Kontak</h2>
        <p className="text-gray-600 mt-1">
          Kelola pesan dan inquiry dari calon client
        </p>
      </div>

      {isLoading && (
        <p className="text-sm text-gray-500">Memuat data pesan kontak...</p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statusOptions.map(option => (
          <div
            key={option.value}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <p className="text-gray-600">{option.label}</p>
            <p className="text-gray-900 mt-1">
              {statusCounts[option.value as keyof typeof statusCounts]}
            </p>
          </div>
        ))}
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
              placeholder="Cari berdasarkan nama, email, atau layanan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-gray-400" />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredMessages.map((message) => (
          <div
            key={message.id}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">{message.name}</h3>
                <p className="text-gray-600">{formatDate(message.created_at)}</p>
              </div>
              {getStatusBadge(message.status)}
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-gray-700">
                <Mail className="h-4 w-4 text-gray-400" />
                <a href={`mailto:${message.email}`} className="hover:text-blue-600">
                  {message.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Phone className="h-4 w-4 text-gray-400" />
                <span>{message.phone}</span>
                <button
                  onClick={() => openWhatsApp(message.phone, message.name)}
                  className="ml-auto flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Service & Budget */}
            <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-600">Layanan</p>
                <p className="text-gray-900">{message.service}</p>
              </div>
              <div>
                <p className="text-gray-600">Budget</p>
                <p className="text-gray-900">Rp {message.budget}</p>
              </div>
            </div>

            {/* Message */}
            <div className="mb-4">
              <p className="text-gray-600 mb-1">Pesan:</p>
              <p className="text-gray-700 line-clamp-3">{message.message}</p>
            </div>

            {/* Status Actions */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-gray-600 mb-2">Ubah Status:</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleStatusChange(message.id, 'new')}
                  className={`flex-1 px-3 py-1.5 rounded-lg transition-colors ${
                    message.status === 'new'
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                  }`}
                >
                  Baru
                </button>
                <button
                  onClick={() => handleStatusChange(message.id, 'in_progress')}
                  className={`flex-1 px-3 py-1.5 rounded-lg transition-colors ${
                    message.status === 'in_progress'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                  }`}
                >
                  Progress
                </button>
                <button
                  onClick={() => handleStatusChange(message.id, 'done')}
                  className={`flex-1 px-3 py-1.5 rounded-lg transition-colors ${
                    message.status === 'done'
                      ? 'bg-green-600 text-white'
                      : 'bg-green-50 text-green-700 hover:bg-green-100'
                  }`}
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMessages.length === 0 && !isLoading && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">Tidak ada pesan yang ditemukan</p>
        </div>
      )}
    </div>
  );
}
