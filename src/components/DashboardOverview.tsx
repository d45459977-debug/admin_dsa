import { FolderOpen, Link2, MessageSquare, TrendingUp, FileText } from 'lucide-react';

export function DashboardOverview() {
  const stats = [
    {
      name: 'Total Portofolio',
      value: '24',
      icon: FolderOpen,
      change: '+3 bulan ini',
      changeType: 'positive' as const,
    },
    {
      name: 'Link Aktif',
      value: '5',
      icon: Link2,
      change: '12 total dibuat',
      changeType: 'neutral' as const,
    },
    {
      name: 'Pesan Baru',
      value: '8',
      icon: MessageSquare,
      change: '+2 hari ini',
      changeType: 'positive' as const,
    },
    {
      name: 'Tingkat Konversi',
      value: '68%',
      icon: TrendingUp,
      change: '+5% dari bulan lalu',
      changeType: 'positive' as const,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'message',
      title: 'Pesan baru dari PT Maju Jaya',
      description: 'Tertarik dengan layanan Web Development',
      time: '5 menit yang lalu',
    },
    {
      id: 2,
      type: 'portfolio',
      title: 'Portofolio baru ditambahkan',
      description: 'Website E-Commerce untuk UMKM Berkah',
      time: '2 jam yang lalu',
    },
    {
      id: 3,
      type: 'link',
      title: 'Link sekali pakai digunakan',
      description: 'Client PT Sentosa mengisi formulir brief',
      time: '1 hari yang lalu',
    },
    {
      id: 4,
      type: 'message',
      title: 'Status pesan diubah',
      description: 'Pesan dari CV Makmur → In Progress',
      time: '2 hari yang lalu',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-white">Dashboard Overview</h2>
        <p className="text-gray-300 mt-1">
          Selamat datang di admin panel Digital Studio Agency
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-300">{stat.name}</p>
                  <p className="text-white mt-2">{stat.value}</p>
                  <p className={`text-gray-400 mt-1 ${
                    stat.changeType === 'positive' ? 'text-cyan-400' : ''
                  }`}>
                    {stat.change}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-3 rounded-lg border border-cyan-500/30">
                  <Icon className="h-6 w-6 text-cyan-400" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
        <div className="px-6 py-4 border-b border-white/10">
          <h3 className="text-white">Aktivitas Terbaru</h3>
        </div>
        <div className="divide-y divide-white/10">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="px-6 py-4 hover:bg-white/5 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-white">{activity.title}</p>
                  <p className="text-gray-300 mt-1">{activity.description}</p>
                </div>
                <p className="text-gray-400 ml-4">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-600/80 to-blue-700/80 backdrop-blur-md rounded-xl p-6 text-white border border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
          <FolderOpen className="h-8 w-8 mb-3" />
          <h3 className="text-white mb-2">Tambah Portofolio</h3>
          <p className="text-blue-100 mb-4">
            Tambahkan project terbaru ke dalam portofolio agency
          </p>
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            Mulai
          </button>
        </div>

        <div className="bg-gradient-to-br from-purple-600/80 to-purple-700/80 backdrop-blur-md rounded-xl p-6 text-white border border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/30 transition-all">
          <Link2 className="h-8 w-8 mb-3" />
          <h3 className="text-white mb-2">Buat Link Baru</h3>
          <p className="text-purple-100 mb-4">
            Generate link sekali pakai untuk client baru
          </p>
          <button className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors">
            Generate
          </button>
        </div>

        <div className="bg-gradient-to-br from-green-600/80 to-green-700/80 backdrop-blur-md rounded-xl p-6 text-white border border-green-500/30 hover:shadow-lg hover:shadow-green-500/30 transition-all">
          <MessageSquare className="h-8 w-8 mb-3" />
          <h3 className="text-white mb-2">Lihat Pesan</h3>
          <p className="text-green-100 mb-4">
            Kelola dan respon pesan dari calon client
          </p>
          <button className="bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors">
            Lihat Semua
          </button>
        </div>
      </div>

      {/* Form Brief Info */}
      <div className="bg-gradient-to-br from-orange-600/80 to-orange-700/80 backdrop-blur-md rounded-xl p-6 text-white border border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/30 transition-all">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="h-8 w-8" />
              <h3 className="text-white">Form Brief Proyek Komprehensif</h3>
            </div>
            <p className="text-orange-100 mb-4">
              Form brief lengkap untuk semua jenis project: Web Statis, Landing Page, E-commerce, Sistem Internal, dan Portal/SaaS. 
              Lengkap dengan logika bercabang otomatis berdasarkan layanan yang dipilih client.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">Quick Brief (5 menit)</span>
              <span className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">Brief Lengkap (Detail)</span>
              <span className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">Conditional Logic</span>
              <span className="px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">Multi-step Form</span>
            </div>
            <button className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-50 transition-colors">
              Buka Form Brief
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}