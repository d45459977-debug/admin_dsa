import { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, FileUp, X } from 'lucide-react';
import logoImage from 'figma:asset/36de525d66e8a307ae37c096e5c4a6c29c2434c6.png';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://api.backend.digitalstudioagency.com';

interface FormData {
  // A. Ringkasan Proyek
  companyName: string;
  websiteType: string;
  projectGoal: string;
  currentUrl: string;
  references: string[];

  // B. Profil Bisnis
  industry: string;
  businessDesc: string;
  uvp: string;
  location: string;
  siteLanguage: string;

  // C. Sasaran & KPI
  quantitativeGoal: string;
  kpiTarget: string;

  // D. Target Audiens
  mainSegment: string;
  persona: string;
  dominantDevice: string;

  // E. Brand & Desain
  brandGuide: string;
  colorPalette: string;
  uiStyle: string;
  inspirationSites: string;

  // F. Konten
  contentStatus: string;
  contentLanguage: string;
  importantPages: string;

  // G. Layanan
  selectedService: string;

  // H. Fitur Wajib
  requiredFeatures: string[];

  // I. Struktur Halaman
  mainMenu: string;
  detailPages: string;

  // J. Integrasi
  domain: string;
  emailBusiness: string;
  paymentGateway: string[];
  crm: string[];
  analytics: string[];

  // K. SEO & Growth
  keywords: string;
  seoRegion: string;
  schemaMarkup: string[];

  // L. Legal
  privacyPolicy: string;
  termsConditions: string;
  compliance: string[];

  // M. Teknis & Hosting
  hosting: string;
  performanceTarget: string[];
  techPreference: string;

  // N. E-commerce (conditional)
  catalogType: string;
  skuCount: string;
  paymentMethods: string[];
  shippingMethods: string[];
  shippingRules: string;
  promoFeatures: string[];
  stockManagement: string;
  returnPolicy: string;

  // O. Sistem Internal (conditional)
  systemType: string;
  businessProcess: string;
  userRoles: string;
  internalIntegration: string;
  requiredReports: string;
  dataOwnership: string;

  // P. Portal/SaaS (conditional)
  businessModel: string;
  pricingTiers: string;
  billingCycle: string;
  multiTenant: string;
  onboarding: string;
  productKpi: string;
  securityPolicy: string;

  // Q. Akses & Kredensial
  technicalPic: string;
  picEmail: string;
  picWhatsapp: string;

  // R. Timeline & Anggaran
  goLiveDate: string;
  importantDeadline: string;
  budgetRange: string;

  // S. Stakeholder
  decisionMaker: string;
  updateFrequency: string;
  commChannel: string[];

  // T. Pemeliharaan
  maintenancePlan: string;
  maintenanceCoverage: string[];
  responseTime: string;

  // U. Analitik & Peluncuran
  goalTracking: string[];
  uatScenarios: string;
  launchContent: string;
  handoverPlan: string;

  // V. Persetujuan
  scopeApproval: boolean;
}

export function ProjectBriefForm() {
  const [isQuickMode, setIsQuickMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    websiteType: '',
    projectGoal: '',
    currentUrl: '',
    references: ['', '', ''],
    industry: '',
    businessDesc: '',
    uvp: '',
    location: '',
    siteLanguage: 'ID',
    quantitativeGoal: '',
    kpiTarget: '',
    mainSegment: 'B2C',
    persona: '',
    dominantDevice: 'Keduanya',
    brandGuide: '',
    colorPalette: '',
    uiStyle: 'modern',
    inspirationSites: '',
    contentStatus: 'campuran',
    contentLanguage: 'ID',
    importantPages: '',
    selectedService: '',
    requiredFeatures: [],
    mainMenu: 'Beranda, Layanan, Portfolio, Tentang, Kontak',
    detailPages: '',
    domain: '',
    emailBusiness: '',
    paymentGateway: [],
    crm: [],
    analytics: [],
    keywords: '',
    seoRegion: '',
    schemaMarkup: [],
    privacyPolicy: '',
    termsConditions: '',
    compliance: [],
    hosting: 'dikelola-dsa',
    performanceTarget: [],
    techPreference: '',
    catalogType: '',
    skuCount: '',
    paymentMethods: [],
    shippingMethods: [],
    shippingRules: '',
    promoFeatures: [],
    stockManagement: '',
    returnPolicy: '',
    systemType: '',
    businessProcess: '',
    userRoles: '',
    internalIntegration: '',
    requiredReports: '',
    dataOwnership: '',
    businessModel: '',
    pricingTiers: '',
    billingCycle: '',
    multiTenant: '',
    onboarding: '',
    productKpi: '',
    securityPolicy: '',
    technicalPic: '',
    picEmail: '',
    picWhatsapp: '',
    goLiveDate: '',
    importantDeadline: '',
    budgetRange: '',
    decisionMaker: '',
    updateFrequency: 'mingguan',
    commChannel: [],
    maintenancePlan: '',
    maintenanceCoverage: [],
    responseTime: '',
    goalTracking: [],
    uatScenarios: '',
    launchContent: '',
    handoverPlan: '',
    scopeApproval: false,
  });

  const websiteTypes = [
    'Web Statis',
    'Landing Page',
    'Web Dinamis (Fullstack)',
    'E-commerce',
    'Web Sistem Internal',
    'Portal/SaaS',
  ];

  const budgetRanges: Record<string, string> = {
    'Web Statis': 'Rp 1.8–3.5 juta',
    'Landing Page': 'Rp 1.2–4 juta',
    'Web Dinamis (Fullstack)': 'Rp 6–20 juta',
    'E-commerce': 'Rp 5–35 juta',
    'Web Sistem Internal': 'Rp 12–50 juta',
    'Portal/SaaS': 'Rp 20–100+ juta',
  };

  const allFeatures = [
    'Form kontak / CTA WhatsApp / Live chat',
    'Blog/Artikel',
    'Multi-bahasa',
    'Integrasi peta / cabang',
    'Testimonial / portofolio',
    'Newsletter (email capture)',
    'Auth (login/daftar)',
    'Dashboard',
    'Upload file / manajemen media',
    'Role & permission (admin/editor/user)',
  ];

  const totalSteps = isQuickMode ? 1 : 10;

  const handleFeatureToggle = (feature: string) => {
    setFormData((prev) => ({
      ...prev,
      requiredFeatures: prev.requiredFeatures.includes(feature)
        ? prev.requiredFeatures.filter((f) => f !== feature)
        : [...prev.requiredFeatures, feature],
    }));
  };

  const handleArrayToggle = (field: keyof FormData, value: string) => {
    setFormData((prev) => {
      const currentArray = prev[field] as string[];
      return {
        ...prev,
        [field]: currentArray.includes(value)
          ? currentArray.filter((v) => v !== value)
          : [...currentArray, value],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const serviceKey = formData.websiteType || formData.selectedService;
      const computedBudgetRange = serviceKey
        ? budgetRanges[serviceKey] ?? formData.budgetRange
        : formData.budgetRange;

      const payload: FormData = {
        ...formData,
        websiteType: serviceKey,
        budgetRange: computedBudgetRange,
      };

      const res = await fetch(`${API_BASE_URL}/api/project-briefs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let message = `Gagal mengirim brief (status ${res.status})`;
        try {
          const data = await res.json();
          if (data?.message) message = data.message;
        } catch {
          // ignore
        }
        throw new Error(message);
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengirim brief. Coba lagi.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderQuickBrief = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-900">Quick Brief - Estimasi waktu: 5 menit</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-2">
            1. Tujuan Utama Proyek <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            value={formData.projectGoal}
            onChange={(e) =>
              setFormData({ ...formData, projectGoal: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Tingkatkan lead, penjualan, atau edukasi brand"
            maxLength={160}
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            2. Layanan yang Dipilih <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.selectedService}
            onChange={(e) =>
              setFormData({ ...formData, selectedService: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Pilih layanan</option>
            {websiteTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            3. Contoh Referensi (Maks 3 Link)
          </label>
          {formData.references.map((ref, idx) => (
            <input
              key={idx}
              type="url"
              value={ref}
              onChange={(e) => {
                const newRefs = [...formData.references];
                newRefs[idx] = e.target.value;
                setFormData({ ...formData, references: newRefs });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
              placeholder={`Link referensi ${idx + 1}`}
            />
          ))}
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            4. Sitemap Dasar <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            value={formData.mainMenu}
            onChange={(e) =>
              setFormData({ ...formData, mainMenu: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Beranda, Layanan, Portfolio, Tentang, Kontak"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            5. Status Konten <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.contentStatus}
            onChange={(e) =>
              setFormData({ ...formData, contentStatus: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="sudah-siap">Sudah Siap</option>
            <option value="perlu-ditulis">Perlu Ditulis</option>
            <option value="campuran">Campuran</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            6. Fitur Wajib (Pilih 3-5)
          </label>
          <div className="space-y-2">
            {allFeatures.slice(0, 6).map((feature) => (
              <label key={feature} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.requiredFeatures.includes(feature)}
                  onChange={() => handleFeatureToggle(feature)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{feature}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">
              7. Deadline <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              value={formData.goLiveDate}
              onChange={(e) =>
                setFormData({ ...formData, goLiveDate: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              Anggaran <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={
                formData.selectedService
                  ? budgetRanges[formData.selectedService]
                  : ''
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              disabled
              placeholder="Pilih layanan terlebih dahulu"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            8. Kontak PIC <span className="text-red-600">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              value={formData.technicalPic}
              onChange={(e) =>
                setFormData({ ...formData, technicalPic: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Nama PIC"
              required
            />
            <input
              type="email"
              value={formData.picEmail}
              onChange={(e) =>
                setFormData({ ...formData, picEmail: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Email"
              required
            />
            <input
              type="tel"
              value={formData.picWhatsapp}
              onChange={(e) =>
                setFormData({ ...formData, picWhatsapp: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="WhatsApp"
              required
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">A. Ringkasan Proyek</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Nama Perusahaan / Brand <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={formData.companyName}
          onChange={(e) =>
            setFormData({ ...formData, companyName: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="PT Digital Studio Agency"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Website yang Diminta <span className="text-red-600">*</span>
        </label>
        <select
          value={formData.websiteType}
          onChange={(e) =>
            setFormData({
              ...formData,
              websiteType: e.target.value,
              selectedService: e.target.value,
            })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        >
          <option value="">Pilih tipe website</option>
          {websiteTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {formData.websiteType && (
          <p className="mt-2 text-gray-600">
            Estimasi anggaran: {budgetRanges[formData.websiteType]}
          </p>
        )}
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Tujuan Utama Proyek <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={formData.projectGoal}
          onChange={(e) =>
            setFormData({ ...formData, projectGoal: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Tingkatkan lead, penjualan, edukasi brand"
          maxLength={160}
          required
        />
        <p className="mt-1 text-gray-500">
          {formData.projectGoal.length}/160 karakter
        </p>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          URL Situs Saat Ini (Jika Ada)
        </label>
        <input
          type="url"
          value={formData.currentUrl}
          onChange={(e) =>
            setFormData({ ...formData, currentUrl: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="https://example.com"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Contoh Referensi (Maks 3 Link)
        </label>
        {formData.references.map((ref, idx) => (
          <input
            key={idx}
            type="url"
            value={ref}
            onChange={(e) => {
              const newRefs = [...formData.references];
              newRefs[idx] = e.target.value;
              setFormData({ ...formData, references: newRefs });
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
            placeholder={`Link referensi ${idx + 1}`}
          />
        ))}
      </div>

      <h3 className="text-gray-900 pt-4">B. Profil Bisnis</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 mb-2">
            Industri <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            value={formData.industry}
            onChange={(e) =>
              setFormData({ ...formData, industry: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Teknologi, Fashion, F&B, dll"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Bahasa Situs <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.siteLanguage}
            onChange={(e) =>
              setFormData({ ...formData, siteLanguage: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="ID">Indonesia</option>
            <option value="EN">English</option>
            <option value="Bilingual">Bilingual (ID + EN)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Deskripsi Singkat Bisnis <span className="text-red-600">*</span>
        </label>
        <textarea
          value={formData.businessDesc}
          onChange={(e) =>
            setFormData({ ...formData, businessDesc: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="Jelaskan bisnis Anda dalam 1-2 kalimat"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Unique Value Proposition (UVP)
        </label>
        <input
          type="text"
          value={formData.uvp}
          onChange={(e) => setFormData({ ...formData, uvp: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Apa yang membuat bisnis Anda unik?"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Lokasi Operasional</label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Jakarta, Indonesia"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">C. Sasaran & KPI</h3>

      <div>
        <label className="block text-gray-700 mb-2">Sasaran Kuantitatif</label>
        <select
          value={formData.quantitativeGoal}
          onChange={(e) =>
            setFormData({ ...formData, quantitativeGoal: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Pilih sasaran</option>
          <option value="form-submit">Lebih banyak form submit</option>
          <option value="traffic">↑ Trafik</option>
          <option value="conversion">↑ Konversi checkout</option>
          <option value="engagement">↑ Waktu tinggal</option>
          <option value="dau">↑ DAU (SaaS)</option>
        </select>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          KPI Awal & Target Waktu
        </label>
        <textarea
          value={formData.kpiTarget}
          onChange={(e) =>
            setFormData({ ...formData, kpiTarget: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="Contoh: Meningkatkan conversion rate dari 2% ke 5% dalam 3 bulan"
        />
      </div>

      <h3 className="text-gray-900 pt-4">D. Target Audiens</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Segment Utama <span className="text-red-600">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['B2C', 'B2B', 'Pemerintah', 'Komunitas'].map((segment) => (
            <label key={segment} className="flex items-center gap-2">
              <input
                type="radio"
                name="mainSegment"
                value={segment}
                checked={formData.mainSegment === segment}
                onChange={(e) =>
                  setFormData({ ...formData, mainSegment: e.target.value })
                }
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">{segment}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Persona Singkat</label>
        <textarea
          value={formData.persona}
          onChange={(e) =>
            setFormData({ ...formData, persona: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="Usia, lokasi, kebutuhan utama (contoh: Wanita 25-35 tahun di Jakarta, butuh skincare natural)"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Device Dominan</label>
        <div className="grid grid-cols-3 gap-3">
          {['Mobile', 'Desktop', 'Keduanya'].map((device) => (
            <label key={device} className="flex items-center gap-2">
              <input
                type="radio"
                name="dominantDevice"
                value={device}
                checked={formData.dominantDevice === device}
                onChange={(e) =>
                  setFormData({ ...formData, dominantDevice: e.target.value })
                }
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">{device}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">E. Brand & Desain</h3>

      <div>
        <label className="block text-gray-700 mb-2">Logo & Identitas Visual</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FileUp className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Upload logo (SVG/PNG)</p>
          <p className="text-gray-500">Atau masukkan URL</p>
          <input
            type="url"
            className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://example.com/logo.svg"
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Panduan Brand (Brand Guideline)
        </label>
        <input
          type="url"
          value={formData.brandGuide}
          onChange={(e) =>
            setFormData({ ...formData, brandGuide: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Link ke brand guideline atau upload file"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Palet Warna (Hex)</label>
        <input
          type="text"
          value={formData.colorPalette}
          onChange={(e) =>
            setFormData({ ...formData, colorPalette: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="#1E40AF, #3B82F6, #60A5FA"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Preferensi Gaya UI</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['Minimalis', 'Modern', 'Kreatif', 'Korporat'].map((style) => (
            <label key={style} className="flex items-center gap-2">
              <input
                type="radio"
                name="uiStyle"
                value={style.toLowerCase()}
                checked={formData.uiStyle === style.toLowerCase()}
                onChange={(e) =>
                  setFormData({ ...formData, uiStyle: e.target.value })
                }
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">{style}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Contoh Situs yang Disukai & Alasannya
        </label>
        <textarea
          value={formData.inspirationSites}
          onChange={(e) =>
            setFormData({ ...formData, inspirationSites: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={4}
          placeholder="URL situs + alasan yang Anda sukai dari desainnya"
        />
      </div>

      <h3 className="text-gray-900 pt-4">F. Konten</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Status Konten <span className="text-red-600">*</span>
        </label>
        <select
          value={formData.contentStatus}
          onChange={(e) =>
            setFormData({ ...formData, contentStatus: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        >
          <option value="sudah-siap">Sudah Siap</option>
          <option value="perlu-ditulis">Perlu Ditulis</option>
          <option value="campuran">Campuran</option>
        </select>
        {formData.contentStatus === 'perlu-ditulis' && (
          <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800">
              Kami menyediakan jasa Content Writing & SEO Copywriting
            </p>
          </div>
        )}
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Bahasa Konten <span className="text-red-600">*</span>
        </label>
        <select
          value={formData.contentLanguage}
          onChange={(e) =>
            setFormData({ ...formData, contentLanguage: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        >
          <option value="ID">Indonesia</option>
          <option value="EN">English</option>
          <option value="Bilingual">Bilingual (ID + EN)</option>
        </select>
        {formData.contentLanguage === 'Bilingual' && (
          <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">
              Silakan siapkan konten dalam kedua bahasa atau gunakan jasa
              terjemahan kami
            </p>
          </div>
        )}
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Halaman Penting & Outline Teks
        </label>
        <textarea
          value={formData.importantPages}
          onChange={(e) =>
            setFormData({ ...formData, importantPages: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={5}
          placeholder="Sebutkan halaman penting beserta outline kontennya"
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">H. Fitur Wajib</h3>
      <p className="text-gray-600">
        Pilih fitur-fitur yang diperlukan untuk website Anda
      </p>

      <div className="space-y-3">
        {allFeatures.map((feature) => (
          <label
            key={feature}
            className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={formData.requiredFeatures.includes(feature)}
              onChange={() => handleFeatureToggle(feature)}
              className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">{feature}</span>
          </label>
        ))}
      </div>

      <h3 className="text-gray-900 pt-4">I. Struktur Halaman (Sitemap)</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Menu Utama <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={formData.mainMenu}
          onChange={(e) =>
            setFormData({ ...formData, mainMenu: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Beranda, Layanan, Portfolio, Tentang, Kontak"
          required
        />
        <p className="mt-1 text-gray-500">Pisahkan dengan koma</p>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Halaman Detail Layanan (Opsional)
        </label>
        <textarea
          value={formData.detailPages}
          onChange={(e) =>
            setFormData({ ...formData, detailPages: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="Sebutkan halaman detail yang diperlukan"
        />
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">J. Integrasi</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Domain <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={formData.domain}
          onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="example.com (punya/butuh dibeli)"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Email Bisnis</label>
        <input
          type="text"
          value={formData.emailBusiness}
          onChange={(e) =>
            setFormData({ ...formData, emailBusiness: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Google Workspace / Microsoft 365 / Lainnya"
        />
      </div>

      {(formData.websiteType === 'E-commerce' ||
        formData.selectedService === 'E-commerce') && (
        <div>
          <label className="block text-gray-700 mb-2">Payment Gateway</label>
          <div className="space-y-2">
            {['Midtrans', 'Xendit', 'Tripay', 'Stripe', 'PayPal'].map(
              (gateway) => (
                <label key={gateway} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.paymentGateway.includes(gateway)}
                    onChange={() => handleArrayToggle('paymentGateway', gateway)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{gateway}</span>
                </label>
              )
            )}
          </div>
        </div>
      )}

      <div>
        <label className="block text-gray-700 mb-2">
          CRM / WA API / Email Marketing
        </label>
        <div className="space-y-2">
          {['HubSpot', 'Mailchimp', 'Kirim.email', 'WA Cloud API'].map(
            (tool) => (
              <label key={tool} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.crm.includes(tool)}
                  onChange={() => handleArrayToggle('crm', tool)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{tool}</span>
              </label>
            )
          )}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Analytics & Tag Manager
        </label>
        <div className="space-y-2">
          {[
            'Google Analytics 4',
            'Google Tag Manager',
            'Meta Pixel',
            'TikTok Pixel',
          ].map((tool) => (
            <label key={tool} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.analytics.includes(tool)}
                onChange={() => handleArrayToggle('analytics', tool)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">{tool}</span>
            </label>
          ))}
        </div>
      </div>

      <h3 className="text-gray-900 pt-4">K. SEO & Growth</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Keyword Utama (3-5 kata kunci)
        </label>
        <input
          type="text"
          value={formData.keywords}
          onChange={(e) =>
            setFormData({ ...formData, keywords: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="digital agency jakarta, web development, iot solutions"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Wilayah Target SEO
        </label>
        <input
          type="text"
          value={formData.seoRegion}
          onChange={(e) =>
            setFormData({ ...formData, seoRegion: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Jakarta, Indonesia / Global"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Schema Markup</label>
        <div className="space-y-2">
          {['Organization', 'LocalBusiness', 'Product', 'FAQ', 'Article'].map(
            (schema) => (
              <label key={schema} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.schemaMarkup.includes(schema)}
                  onChange={() => handleArrayToggle('schemaMarkup', schema)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{schema}</span>
              </label>
            )
          )}
        </div>
      </div>
    </div>
  );

  const renderEcommerceSection = () => {
    if (
      formData.websiteType !== 'E-commerce' &&
      formData.selectedService !== 'E-commerce'
    ) {
      return null;
    }

    return (
      <div className="space-y-6 mt-6 p-6 bg-purple-50 border border-purple-200 rounded-xl">
        <h3 className="text-gray-900">N. Khusus E-commerce</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">
              Jenis Katalog <span className="text-red-600">*</span>
            </label>
            <select
              value={formData.catalogType}
              onChange={(e) =>
                setFormData({ ...formData, catalogType: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Pilih jenis</option>
              <option value="simple">Simple</option>
              <option value="variant">Variant (ukuran/warna)</option>
              <option value="bundle">Bundle</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              Jumlah SKU Awal <span className="text-red-600">*</span>
            </label>
            <input
              type="number"
              value={formData.skuCount}
              onChange={(e) =>
                setFormData({ ...formData, skuCount: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="100"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Metode Pengiriman <span className="text-red-600">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {['JNE', 'J&T', 'SiCepat', 'GoSend', 'GrabExpress', 'Custom'].map(
              (method) => (
                <label key={method} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.shippingMethods.includes(method)}
                    onChange={() =>
                      handleArrayToggle('shippingMethods', method)
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{method}</span>
                </label>
              )
            )}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Aturan Ongkir</label>
          <select
            value={formData.shippingRules}
            onChange={(e) =>
              setFormData({ ...formData, shippingRules: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Pilih aturan</option>
            <option value="flat">Flat Rate</option>
            <option value="weight">Berdasarkan Berat</option>
            <option value="zone">Zonasi Wilayah</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Fitur Promo</label>
          <div className="space-y-2">
            {['Voucher/Kupon', 'Flash Sale', 'Loyalty Program', 'Referral'].map(
              (promo) => (
                <label key={promo} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.promoFeatures.includes(promo)}
                    onChange={() =>
                      handleArrayToggle('promoFeatures', promo)
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{promo}</span>
                </label>
              )
            )}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Manajemen Stok</label>
          <select
            value={formData.stockManagement}
            onChange={(e) =>
              setFormData({ ...formData, stockManagement: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Pilih manajemen</option>
            <option value="single">Stok Pusat</option>
            <option value="multi">Multi Cabang</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Kebijakan Komplain & Retur
          </label>
          <textarea
            value={formData.returnPolicy}
            onChange={(e) =>
              setFormData({ ...formData, returnPolicy: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="SOP singkat untuk penanganan komplain dan retur produk"
          />
        </div>
      </div>
    );
  };

  const renderInternalSystemSection = () => {
    if (
      formData.websiteType !== 'Web Sistem Internal' &&
      formData.selectedService !== 'Web Sistem Internal'
    ) {
      return null;
    }

    return (
      <div className="space-y-6 mt-6 p-6 bg-orange-50 border border-orange-200 rounded-xl">
        <h3 className="text-gray-900">O. Khusus Web Sistem Internal</h3>

        <div>
          <label className="block text-gray-700 mb-2">
            Jenis Sistem <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.systemType}
            onChange={(e) =>
              setFormData({ ...formData, systemType: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Pilih jenis sistem</option>
            <option value="erp">ERP (Enterprise Resource Planning)</option>
            <option value="hrm">HRM (Human Resource Management)</option>
            <option value="inventory">Inventory Management</option>
            <option value="helpdesk">Helpdesk / Ticketing</option>
            <option value="other">Lainnya</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Proses Bisnis Inti <span className="text-red-600">*</span>
          </label>
          <textarea
            value={formData.businessProcess}
            onChange={(e) =>
              setFormData({ ...formData, businessProcess: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            placeholder="Jelaskan tahapan proses bisnis yang perlu diotomasi"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Peran Pengguna & Hak Akses <span className="text-red-600">*</span>
          </label>
          <textarea
            value={formData.userRoles}
            onChange={(e) =>
              setFormData({ ...formData, userRoles: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Admin, Manager, Staff - sebutkan peran dan hak aksesnya"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Integrasi Internal</label>
          <textarea
            value={formData.internalIntegration}
            onChange={(e) =>
              setFormData({ ...formData, internalIntegration: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="API, database lama, Excel import/export, dll"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Laporan yang Dibutuhkan
          </label>
          <textarea
            value={formData.requiredReports}
            onChange={(e) =>
              setFormData({ ...formData, requiredReports: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Laporan penjualan, inventory, absensi (PDF/Excel/Dashboard)"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Kepemilikan Data & Backup
          </label>
          <select
            value={formData.dataOwnership}
            onChange={(e) =>
              setFormData({ ...formData, dataOwnership: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Pilih frekuensi backup</option>
            <option value="daily">Backup Harian</option>
            <option value="weekly">Backup Mingguan</option>
            <option value="monthly">Backup Bulanan</option>
          </select>
        </div>
      </div>
    );
  };

  const renderPortalSaaSSection = () => {
    if (
      formData.websiteType !== 'Portal/SaaS' &&
      formData.selectedService !== 'Portal/SaaS'
    ) {
      return null;
    }

    return (
      <div className="space-y-6 mt-6 p-6 bg-green-50 border border-green-200 rounded-xl">
        <h3 className="text-gray-900">P. Khusus Portal / SaaS</h3>

        <div>
          <label className="block text-gray-700 mb-2">
            Model Bisnis <span className="text-red-600">*</span>
          </label>
          <select
            value={formData.businessModel}
            onChange={(e) =>
              setFormData({ ...formData, businessModel: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Pilih model</option>
            <option value="subscription">Subscription</option>
            <option value="freemium">Freemium</option>
            <option value="one-time">One-time Purchase</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Tier Paket & Fitur <span className="text-red-600">*</span>
          </label>
          <textarea
            value={formData.pricingTiers}
            onChange={(e) =>
              setFormData({ ...formData, pricingTiers: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            placeholder="Basic: fitur A, B; Pro: fitur A, B, C, D; Enterprise: semua fitur + support"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Siklus Penagihan</label>
          <div className="space-y-2">
            {['Bulanan', 'Tahunan', 'Trial 14 hari', 'Proration'].map(
              (cycle) => (
                <label key={cycle} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.billingCycle.includes(cycle)}
                    onChange={() =>
                      setFormData({
                        ...formData,
                        billingCycle: formData.billingCycle.includes(cycle)
                          ? formData.billingCycle.replace(cycle, '')
                          : formData.billingCycle + cycle,
                      })
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{cycle}</span>
                </label>
              )
            )}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Multi-Tenant (Isolasi Data per Tenant)
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="multiTenant"
                value="ya"
                checked={formData.multiTenant === 'ya'}
                onChange={(e) =>
                  setFormData({ ...formData, multiTenant: e.target.value })
                }
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">Ya</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="multiTenant"
                value="tidak"
                checked={formData.multiTenant === 'tidak'}
                onChange={(e) =>
                  setFormData({ ...formData, multiTenant: e.target.value })
                }
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">Tidak</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Onboarding & Support</label>
          <textarea
            value={formData.onboarding}
            onChange={(e) =>
              setFormData({ ...formData, onboarding: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Product tour, help center, ticketing support"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">KPI Produk</label>
          <textarea
            value={formData.productKpi}
            onChange={(e) =>
              setFormData({ ...formData, productKpi: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Signup rate, activation, retention (DAU/WAU/MAU), churn rate"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Kebijakan Keamanan</label>
          <textarea
            value={formData.securityPolicy}
            onChange={(e) =>
              setFormData({ ...formData, securityPolicy: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Enkripsi data, audit log, SLA uptime 99.9%"
          />
        </div>
      </div>
    );
  };

  const renderStep6 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">L. Legal & Kepatuhan</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Kebijakan Privasi & Cookies
        </label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="privacyPolicy"
              value="upload"
              checked={formData.privacyPolicy === 'upload'}
              onChange={(e) =>
                setFormData({ ...formData, privacyPolicy: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">Saya akan upload draf</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="privacyPolicy"
              value="template"
              checked={formData.privacyPolicy === 'template'}
              onChange={(e) =>
                setFormData({ ...formData, privacyPolicy: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">Minta template dari DSA</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Syarat & Ketentuan Layanan
        </label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="termsConditions"
              value="upload"
              checked={formData.termsConditions === 'upload'}
              onChange={(e) =>
                setFormData({ ...formData, termsConditions: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">Saya akan upload draf</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="termsConditions"
              value="template"
              checked={formData.termsConditions === 'template'}
              onChange={(e) =>
                setFormData({ ...formData, termsConditions: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">Minta template dari DSA</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Kepatuhan (jika relevan)
        </label>
        <div className="space-y-2">
          {['GDPR (EU)', 'PDPA (Singapore)', 'UU PDP (Indonesia)'].map(
            (comp) => (
              <label key={comp} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.compliance.includes(comp)}
                  onChange={() => handleArrayToggle('compliance', comp)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{comp}</span>
              </label>
            )
          )}
        </div>
      </div>

      <h3 className="text-gray-900 pt-4">M. Teknis & Hosting</h3>

      <div>
        <label className="block text-gray-700 mb-2">Hosting</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="hosting"
              value="client"
              checked={formData.hosting === 'client'}
              onChange={(e) =>
                setFormData({ ...formData, hosting: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">Disediakan oleh klien</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="hosting"
              value="dikelola-dsa"
              checked={formData.hosting === 'dikelola-dsa'}
              onChange={(e) =>
                setFormData({ ...formData, hosting: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">
              Dikelola oleh Digital Studio Agency
            </span>
          </label>
        </div>
        {formData.hosting === 'dikelola-dsa' && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800 mb-2">Mohon informasikan:</p>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-2"
              placeholder="Lokasi server yang diinginkan (SG/US/ID)"
            />
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Estimasi trafik bulanan (visitor/bulan)"
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Target Performa</label>
        <div className="space-y-2">
          {['Lighthouse Score > 90', 'TTFB < 200ms', 'CDN Global'].map(
            (perf) => (
              <label key={perf} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.performanceTarget.includes(perf)}
                  onChange={() => handleArrayToggle('performanceTarget', perf)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{perf}</span>
              </label>
            )
          )}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Teknologi Preferensi (Opsional)
        </label>
        <input
          type="text"
          value={formData.techPreference}
          onChange={(e) =>
            setFormData({ ...formData, techPreference: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Next.js, React, Node.js, Supabase, dll"
        />
      </div>

      {renderEcommerceSection()}
      {renderInternalSystemSection()}
      {renderPortalSaaSSection()}
    </div>
  );

  const renderStep7 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">Q. Akses & Kredensial</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          PIC Teknis <span className="text-red-600">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={formData.technicalPic}
            onChange={(e) =>
              setFormData({ ...formData, technicalPic: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Nama PIC"
            required
          />
          <input
            type="email"
            value={formData.picEmail}
            onChange={(e) =>
              setFormData({ ...formData, picEmail: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Email"
            required
          />
          <input
            type="tel"
            value={formData.picWhatsapp}
            onChange={(e) =>
              setFormData({ ...formData, picWhatsapp: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="WhatsApp"
            required
          />
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">
          Akses domain/DNS dan media sosial akan dibagikan secara aman melalui
          password manager setelah kickoff meeting.
        </p>
      </div>

      <h3 className="text-gray-900 pt-4">R. Timeline & Anggaran</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 mb-2">
            Target Go-Live <span className="text-red-600">*</span>
          </label>
          <input
            type="date"
            value={formData.goLiveDate}
            onChange={(e) =>
              setFormData({ ...formData, goLiveDate: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2">
            Deadline Penting (Campaign/Event)
          </label>
          <input
            type="text"
            value={formData.importantDeadline}
            onChange={(e) =>
              setFormData({ ...formData, importantDeadline: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Contoh: Ramadan Sale 1 Maret 2025"
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Kisaran Anggaran <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={
            formData.websiteType ? budgetRanges[formData.websiteType] : ''
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
          disabled
          placeholder="Pilih tipe website di Bagian A"
        />
      </div>
    </div>
  );

  const renderStep8 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">S. Stakeholder & Komunikasi</h3>

      <div>
        <label className="block text-gray-700 mb-2">
          Pengambil Keputusan <span className="text-red-600">*</span>
        </label>
        <input
          type="text"
          value={formData.decisionMaker}
          onChange={(e) =>
            setFormData({ ...formData, decisionMaker: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Nama & Peran (contoh: Budi Santoso - Direktur)"
          required
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Frekuensi Update <span className="text-red-600">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['Harian', 'Mingguan', 'Bi-weekly'].map((freq) => (
            <label key={freq} className="flex items-center gap-2">
              <input
                type="radio"
                name="updateFrequency"
                value={freq.toLowerCase()}
                checked={formData.updateFrequency === freq.toLowerCase()}
                onChange={(e) =>
                  setFormData({ ...formData, updateFrequency: e.target.value })
                }
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">{freq}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Channel Komunikasi <span className="text-red-600">*</span>
        </label>
        <div className="space-y-2">
          {['WhatsApp', 'Email', 'Slack', 'Project Management Tool'].map(
            (channel) => (
              <label key={channel} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.commChannel.includes(channel)}
                  onChange={() => handleArrayToggle('commChannel', channel)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{channel}</span>
              </label>
            )
          )}
        </div>
      </div>

      <h3 className="text-gray-900 pt-4">T. Pemeliharaan & SLA</h3>

      <div>
        <label className="block text-gray-700 mb-2">Maintenance Plan</label>
        <select
          value={formData.maintenancePlan}
          onChange={(e) =>
            setFormData({ ...formData, maintenancePlan: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Pilih paket maintenance</option>
          <option value="monthly">Bulanan</option>
          <option value="yearly">Tahunan</option>
          <option value="adhoc">Ad-hoc (on-demand)</option>
        </select>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Cakupan Maintenance
        </label>
        <div className="space-y-2">
          {['Update Security', 'Backup Rutin', 'Bugfix Minor', 'Content Support'].map(
            (coverage) => (
              <label key={coverage} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.maintenanceCoverage.includes(coverage)}
                  onChange={() =>
                    handleArrayToggle('maintenanceCoverage', coverage)
                  }
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700">{coverage}</span>
              </label>
            )
          )}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Waktu Respon</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="responseTime"
              value="critical"
              checked={formData.responseTime === 'critical'}
              onChange={(e) =>
                setFormData({ ...formData, responseTime: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">
              Kritikal (&lt; 4 jam)
            </span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="responseTime"
              value="normal"
              checked={formData.responseTime === 'normal'}
              onChange={(e) =>
                setFormData({ ...formData, responseTime: e.target.value })
              }
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700">Normal (1-2 hari)</span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderStep9 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">U. Analitik, QA & Peluncuran</h3>

      <div>
        <label className="block text-gray-700 mb-2">Goal Tracking</label>
        <div className="space-y-2">
          {[
            'Form Submit',
            'Checkout Complete',
            'User Signup',
            'Video Play',
            'File Download',
          ].map((goal) => (
            <label key={goal} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.goalTracking.includes(goal)}
                onChange={() => handleArrayToggle('goalTracking', goal)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">{goal}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          UAT: Skenario Uji yang Diharapkan
        </label>
        <textarea
          value={formData.uatScenarios}
          onChange={(e) =>
            setFormData({ ...formData, uatScenarios: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={4}
          placeholder="Contoh: User register → login → add to cart → checkout"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Konten Peluncuran</label>
        <textarea
          value={formData.launchContent}
          onChange={(e) =>
            setFormData({ ...formData, launchContent: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={4}
          placeholder="Copy hero section, meta title/description, og:image untuk social share"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Rencana Handover</label>
        <textarea
          value={formData.handoverPlan}
          onChange={(e) =>
            setFormData({ ...formData, handoverPlan: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
          rows={3}
          placeholder="Video tutorial admin panel, dokumentasi user guide, training session"
        />
      </div>
    </div>
  );

  const renderStep10 = () => (
    <div className="space-y-6">
      <h3 className="text-gray-900">V. Dokumen & Persetujuan</h3>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-blue-900 mb-3">Checklist File yang Harus Dikirim:</h4>
        <ul className="space-y-2 text-blue-800">
          <li className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>Logo (SVG/PNG), Brand Guideline (PDF)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>Konten teks per halaman (DOC/MD), Aset media (JPG/MP4)</span>
          </li>
          {(formData.websiteType === 'E-commerce' ||
            formData.selectedService === 'E-commerce') && (
            <li className="flex items-start gap-2">
              <span className="mt-1">•</span>
              <span>Data produk (CSV/Excel) - untuk e-commerce</span>
            </li>
          )}
          {(formData.websiteType === 'Web Sistem Internal' ||
            formData.websiteType === 'Portal/SaaS') && (
            <li className="flex items-start gap-2">
              <span className="mt-1">•</span>
              <span>
                Struktur organisasi & peran - untuk sistem internal/SaaS
              </span>
            </li>
          )}
          <li className="flex items-start gap-2">
            <span className="mt-1">•</span>
            <span>Draft legal: Privasi, S&K, Cookies</span>
          </li>
        </ul>
      </div>

      <div>
        <label className="flex items-start gap-3 p-4 border-2 border-blue-600 rounded-lg cursor-pointer bg-blue-50">
          <input
            type="checkbox"
            checked={formData.scopeApproval}
            onChange={(e) =>
              setFormData({ ...formData, scopeApproval: e.target.checked })
            }
            className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            required
          />
          <div>
            <span className="text-gray-900">
              Persetujuan Scope <span className="text-red-600">*</span>
            </span>
            <p className="text-gray-700 mt-1">
              Saya menyetujui ruang lingkup awal, timeline, dan biaya estimasi
              yang telah dibahas. Perubahan besar di luar scope akan dikenakan
              change request.
            </p>
          </div>
        </label>
      </div>

      <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-gray-700 mb-3">Tanda Tangan Digital:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={formData.technicalPic}
            className="px-3 py-2 border border-gray-300 rounded-lg bg-white"
            placeholder="Nama lengkap"
            disabled
          />
          <input
            type="date"
            value={new Date().toISOString().split('T')[0]}
            className="px-3 py-2 border border-gray-300 rounded-lg bg-white"
            disabled
          />
        </div>
      </div>

      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-green-800">
          Setelah submit, tim kami akan menghubungi Anda dalam 1x24 jam untuk
          kickoff meeting dan pembahasan lebih detail.
        </p>
      </div>
    </div>
  );

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50 px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-gray-900 mb-3">Brief Proyek Terkirim!</h2>
            <p className="text-gray-600 mb-6">
              Terima kasih telah mengisi form brief proyek dengan lengkap. Tim
              Digital Studio Agency akan menghubungi Anda dalam 1x24 jam untuk
              kickoff meeting.
            </p>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-blue-800">
                Check email Anda untuk konfirmasi dan detail selanjutnya.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4 p-3 shadow-lg border border-gray-100">
            <img
              src={logoImage}
              alt="Digital Studio Agency"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-gray-900 mb-2">Form Brief Proyek Web</h1>
          <p className="text-gray-600">Digital Studio Agency</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setIsQuickMode(false)}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                !isQuickMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              disabled={isSubmitting}
            >
              Brief Lengkap (Detail)
            </button>
            <button
              type="button"
              onClick={() => setIsQuickMode(true)}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                isQuickMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              disabled={isSubmitting}
            >
              Quick Brief (5 Menit)
            </button>
          </div>
        </div>

        {!isQuickMode && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">Progress</span>
              <span className="text-gray-700">
                {currentStep} / {totalSteps}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        )}

        {submitError && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 mb-4 text-sm">
            {submitError}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-gray-200 p-8"
        >
          {isQuickMode ? (
            renderQuickBrief()
          ) : (
            <>
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}
              {currentStep === 5 && renderStep5()}
              {currentStep === 6 && renderStep6()}
              {currentStep === 7 && renderStep7()}
              {currentStep === 8 && renderStep8()}
              {currentStep === 9 && renderStep9()}
              {currentStep === 10 && renderStep10()}
            </>
          )}

          <div className="flex items-center gap-3 pt-6 mt-6 border-t border-gray-200">
            {!isQuickMode && currentStep > 1 && (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-2 px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60"
                disabled={isSubmitting}
              >
                <ChevronLeft className="h-5 w-5" />
                Sebelumnya
              </button>
            )}

            {!isQuickMode && currentStep < totalSteps && (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep + 1)}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ml-auto disabled:opacity-60"
                disabled={isSubmitting}
              >
                Selanjutnya
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            {(isQuickMode || currentStep === totalSteps) && (
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors ml-auto disabled:opacity-70 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                <CheckCircle className="h-5 w-5" />
                {isSubmitting ? 'Mengirim...' : 'Kirim Brief Proyek'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
