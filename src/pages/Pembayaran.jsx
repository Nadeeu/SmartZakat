import { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  ExternalLink,
  Building2,
  QrCode,
  Smartphone,
  Wallet,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { formatRupiah } from '../utils/helpers';

const paymentMethods = [
  {
    id: 'qris',
    name: 'QRIS',
    description: 'Scan QR untuk bayar',
    icon: QrCode,
    color: 'bg-slate-700',
    textColor: 'text-white',
  },
  {
    id: 'va_bca',
    name: 'Bank BCA',
    description: 'Virtual Account',
    icon: Building2,
    color: 'bg-blue-600',
    textColor: 'text-white',
  },
  {
    id: 'va_mandiri',
    name: 'Bank Mandiri',
    description: 'Virtual Account',
    icon: Building2,
    color: 'bg-yellow-500',
    textColor: 'text-slate-900',
  },
  {
    id: 'va_bni',
    name: 'Bank BNI',
    description: 'Virtual Account',
    icon: Building2,
    color: 'bg-orange-500',
    textColor: 'text-white',
  },
  {
    id: 'va_bri',
    name: 'Bank BRI',
    description: 'Virtual Account',
    icon: Building2,
    color: 'bg-blue-800',
    textColor: 'text-white',
  },
  {
    id: 'gopay',
    name: 'GoPay',
    description: 'E-Wallet',
    icon: Smartphone,
    color: 'bg-green-500',
    textColor: 'text-white',
  },
  {
    id: 'ovo',
    name: 'OVO',
    description: 'E-Wallet',
    icon: Wallet,
    color: 'bg-purple-600',
    textColor: 'text-white',
  },
  {
    id: 'dana',
    name: 'DANA',
    description: 'E-Wallet',
    icon: Wallet,
    color: 'bg-blue-500',
    textColor: 'text-white',
  },
  {
    id: 'shopeepay',
    name: 'ShopeePay',
    description: 'E-Wallet',
    icon: Wallet,
    color: 'bg-orange-600',
    textColor: 'text-white',
  },
  {
    id: 'mayar',
    name: 'Mayar',
    description: 'Payment Gateway',
    icon: CreditCard,
    color: 'bg-emerald-600',
    textColor: 'text-white',
  },
];

const zakatOptions = [
  { id: 'fitrah', label: 'Zakat Fitrah' },
  { id: 'penghasilan', label: 'Zakat Penghasilan' },
  { id: 'maal', label: 'Zakat Maal' },
  { id: 'sedekah', label: 'Sedekah/Infaq' },
];

export default function Pembayaran() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    phone: '',
    jenisZakat: '',
    jumlah: '',
  });
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = 'Nama wajib diisi';
    if (!formData.jenisZakat) newErrors.jenisZakat = 'Pilih jenis zakat';
    if (!formData.jumlah || parseFloat(formData.jumlah) <= 0) {
      newErrors.jumlah = 'Jumlah harus lebih dari 0';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSelectPayment = (methodId) => {
    setSelectedPayment(methodId);

    const method = paymentMethods.find((m) => m.id === methodId);
    const paymentId = `ZKT-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;

    let baseUrl;
    if (methodId === 'mayar') {
      baseUrl = 'https://mayar.id/pay';
    } else if (methodId === 'qris') {
      baseUrl = 'https://payment.smartzakat.id/qris';
    } else {
      baseUrl = `https://payment.smartzakat.id/${methodId}`;
    }

    const url = `${baseUrl}/zakat-${formData.jenisZakat}-${paymentId.toLowerCase()}`;

    setPaymentResult({
      url,
      method,
      paymentId,
      amount: parseFloat(formData.jumlah),
    });
    setStep(3);
  };

  const handleJumlahChange = (e) => {
    const value = e.target.value;
    // Only allow positive numbers
    if (value === '' || (parseFloat(value) >= 0 && !value.includes('-'))) {
      setFormData({ ...formData, jumlah: value });
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData({ nama: '', email: '', phone: '', jenisZakat: '', jumlah: '' });
    setSelectedPayment(null);
    setPaymentResult(null);
    setErrors({});
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Pembayaran Zakat</h1>
        </div>
        <p className="text-sm text-slate-400 ml-[52px]">
          Tunaikan zakat dan sedekah Anda dengan mudah dan aman.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-700 text-slate-400'
              }`}
            >
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            {s < 3 && (
              <div
                className={`w-16 h-1 mx-2 rounded ${
                  step > s ? 'bg-emerald-600' : 'bg-slate-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-8 text-xs text-slate-400">
        <span className={step >= 1 ? 'text-emerald-400' : ''}>Data</span>
        <span className={step >= 2 ? 'text-emerald-400' : ''}>Pembayaran</span>
        <span className={step >= 3 ? 'text-emerald-400' : ''}>Selesai</span>
      </div>

      {/* Step 1: Form Data */}
      {step === 1 && (
        <div className="bg-slate-700 rounded-2xl border border-slate-600 p-6 shadow-lg">
          <h3 className="font-bold text-white mb-4">Data Pembayaran</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Nama Lengkap <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                className={`w-full px-4 py-3 bg-slate-800 border rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none ${
                  errors.nama ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {errors.nama && <p className="text-red-400 text-xs mt-1">{errors.nama}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Email (opsional)
                </label>
                <input
                  type="email"
                  placeholder="email@contoh.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  No. HP (opsional)
                </label>
                <input
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Jenis Zakat <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {zakatOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, jenisZakat: opt.id })}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      formData.jenisZakat === opt.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-600 border border-slate-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {errors.jenisZakat && (
                <p className="text-red-400 text-xs mt-1">{errors.jenisZakat}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Jumlah Pembayaran <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
                  Rp
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder="100000"
                  value={formData.jumlah}
                  onChange={handleJumlahChange}
                  onKeyDown={(e) => {
                    if (e.key === '-' || e.key === 'e') e.preventDefault();
                  }}
                  className={`w-full pl-12 pr-4 py-3 bg-slate-800 border rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none ${
                    errors.jumlah ? 'border-red-500' : 'border-slate-600'
                  }`}
                />
              </div>
              {errors.jumlah && <p className="text-red-400 text-xs mt-1">{errors.jumlah}</p>}
              {formData.jumlah && parseFloat(formData.jumlah) > 0 && (
                <p className="text-emerald-400 text-sm mt-2">
                  Total: {formatRupiah(parseFloat(formData.jumlah))}
                </p>
              )}
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              Pilih Metode Pembayaran
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Payment Method */}
      {step === 2 && (
        <div className="bg-slate-700 rounded-2xl border border-slate-600 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-white">Pilih Metode Pembayaran</h3>
            <button
              onClick={() => setStep(1)}
              className="text-sm text-emerald-400 hover:text-emerald-300"
            >
              ← Kembali
            </button>
          </div>

          {/* Summary */}
          <div className="bg-slate-800 rounded-xl p-4 mb-6 border border-slate-600">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-400 text-sm">
                  {zakatOptions.find((o) => o.id === formData.jenisZakat)?.label}
                </p>
                <p className="text-white font-medium">{formData.nama}</p>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm">Total</p>
                <p className="text-emerald-400 font-bold text-xl">
                  {formatRupiah(parseFloat(formData.jumlah))}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Methods Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => handleSelectPayment(method.id)}
                className="p-4 rounded-xl bg-slate-800 border border-slate-600 hover:border-emerald-500 transition-all hover:scale-105"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${method.color} ${method.textColor} flex items-center justify-center mx-auto mb-2`}
                >
                  <method.icon className="w-5 h-5" />
                </div>
                <p className="font-semibold text-white text-sm">{method.name}</p>
                <p className="text-xs text-slate-400">{method.description}</p>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-4 text-xs text-slate-400 justify-center">
            <Shield className="w-4 h-4" />
            <span>Pembayaran aman dan terenkripsi</span>
          </div>
        </div>
      )}

      {/* Step 3: Success */}
      {step === 3 && paymentResult && (
        <div className="bg-slate-700 rounded-2xl border border-slate-600 p-6 shadow-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Payment Link Siap!</h3>
            <p className="text-slate-400 text-sm">
              Silakan selesaikan pembayaran dalam 24 jam
            </p>
          </div>

          {/* Payment Info */}
          <div className="bg-slate-800 rounded-xl p-4 mb-4 border border-slate-600">
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-12 h-12 rounded-xl ${paymentResult.method.color} ${paymentResult.method.textColor} flex items-center justify-center`}
              >
                <paymentResult.method.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-white">{paymentResult.method.name}</p>
                <p className="text-sm text-slate-400">ID: {paymentResult.paymentId}</p>
              </div>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-slate-600">
              <span className="text-slate-400">Total Pembayaran</span>
              <span className="text-emerald-400 font-bold text-xl">
                {formatRupiah(paymentResult.amount)}
              </span>
            </div>
          </div>

          {/* Payment URL */}
          <div className="bg-slate-800 rounded-xl p-4 mb-4 border border-slate-600">
            <p className="text-xs text-slate-400 mb-2">Link Pembayaran:</p>
            <p className="text-sm text-emerald-400 font-mono break-all">{paymentResult.url}</p>
          </div>

          <div className="flex gap-3">
            <a
              href={paymentResult.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              Bayar Sekarang
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText(paymentResult.url);
                alert('Link berhasil disalin!');
              }}
              className="px-4 py-3 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-xl transition-colors"
            >
              Salin
            </button>
          </div>

          <button
            onClick={resetForm}
            className="w-full mt-4 py-3 border border-slate-600 text-slate-300 font-medium rounded-xl hover:bg-slate-600 transition-colors"
          >
            Buat Pembayaran Baru
          </button>
        </div>
      )}
    </div>
  );
}
