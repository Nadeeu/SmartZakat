import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  Coins,
  Wheat,
  Briefcase,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Loader2,
} from 'lucide-react';
import {
  formatRupiah,
  calculateZakatFitrahLocal,
  calculateZakatPenghasilanLocal,
  calculateZakatMaalLocal,
  CONFIG,
  getNisabRupiah,
} from '../utils/helpers';

const zakatTypes = [
  {
    id: 'fitrah',
    title: 'Zakat Fitrah',
    description: 'Zakat wajib di bulan Ramadhan sebelum Hari Raya Idul Fitri.',
    icon: Wheat,
    color: 'amber',
  },
  {
    id: 'penghasilan',
    title: 'Zakat Penghasilan',
    description: 'Zakat atas pendapatan/gaji yang diterima secara rutin.',
    icon: Briefcase,
    color: 'emerald',
  },
  {
    id: 'maal',
    title: 'Zakat Maal',
    description: 'Zakat atas harta kekayaan yang telah mencapai nisab dan haul.',
    icon: Coins,
    color: 'emerald',
  },
];

export default function KalkulatorZakat() {
  const [selectedType, setSelectedType] = useState(null);
  const [result, setResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Form states
  const [fitrahForm, setFitrahForm] = useState({ jumlah_jiwa: 1 });
  const [penghasilanForm, setPenghasilanForm] = useState({
    gaji_bulanan: '',
    penghasilan_lain: '',
  });
  const [maalForm, setMaalForm] = useState({
    tabungan: '',
    emas_gram: '',
    perak_gram: '',
    investasi: '',
    piutang: '',
    hutang: '',
    sudah_haul: true,
  });

  // Validate and sanitize number input (no negative)
  const sanitizeNumber = (value) => {
    if (value === '' || value === null || value === undefined) return '';
    const num = parseFloat(value);
    if (isNaN(num) || num < 0) return '';
    return value;
  };

  const handleCalculate = () => {
    setIsCalculating(true);

    setTimeout(() => {
      let calcResult;

      if (selectedType === 'fitrah') {
        calcResult = calculateZakatFitrahLocal(Math.max(1, fitrahForm.jumlah_jiwa));
      } else if (selectedType === 'penghasilan') {
        calcResult = calculateZakatPenghasilanLocal(
          Math.max(0, parseFloat(penghasilanForm.gaji_bulanan) || 0),
          Math.max(0, parseFloat(penghasilanForm.penghasilan_lain) || 0)
        );
      } else if (selectedType === 'maal') {
        calcResult = calculateZakatMaalLocal({
          tabungan: Math.max(0, parseFloat(maalForm.tabungan) || 0),
          emas_gram: Math.max(0, parseFloat(maalForm.emas_gram) || 0),
          perak_gram: Math.max(0, parseFloat(maalForm.perak_gram) || 0),
          investasi: Math.max(0, parseFloat(maalForm.investasi) || 0),
          piutang: Math.max(0, parseFloat(maalForm.piutang) || 0),
          hutang: Math.max(0, parseFloat(maalForm.hutang) || 0),
          sudah_haul: maalForm.sudah_haul,
        });
      }

      setResult(calcResult);
      setIsCalculating(false);
    }, 500);
  };

  const resetCalculator = () => {
    setSelectedType(null);
    setResult(null);
  };

  // Render type selection
  if (!selectedType) {
    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <PageHeader />

        {/* Info Nisab */}
        <div className="bg-emerald-900/50 border border-emerald-700 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-emerald-300">Informasi Nisab Saat Ini</p>
            <p className="text-emerald-400 mt-1">
              Harga emas: <strong className="text-white">{formatRupiah(CONFIG.HARGA_EMAS_PER_GRAM)}/gram</strong> | Nisab (85 gram emas):{' '}
              <strong className="text-white">{formatRupiah(getNisabRupiah())}</strong>
            </p>
          </div>
        </div>

        {/* Zakat Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {zakatTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className="bg-slate-700 rounded-2xl border border-slate-600 p-6 hover:shadow-lg hover:shadow-emerald-900/30 transition-all duration-300 text-left group hover:border-emerald-500"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  type.color === 'amber' ? 'bg-amber-900/50 text-amber-400' : 'bg-emerald-900/50 text-emerald-400'
                } group-hover:scale-110 transition-transform`}
              >
                <type.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white mb-2">{type.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{type.description}</p>
              <span className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                Hitung Sekarang
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const currentType = zakatTypes.find((t) => t.id === selectedType);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={resetCalculator}
        className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke pilihan zakat
      </button>

      {/* Calculator Card */}
      <div className="bg-slate-700 rounded-2xl border border-slate-600 overflow-hidden shadow-lg">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-700 to-emerald-800 p-6 text-white">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                currentType.color === 'amber' ? 'bg-amber-400/20' : 'bg-white/10'
              }`}
            >
              <currentType.icon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Kalkulator {currentType.title}</h2>
              <p className="text-emerald-100 text-sm">{currentType.description}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {selectedType === 'fitrah' && (
            <FitrahForm form={fitrahForm} setForm={setFitrahForm} />
          )}
          {selectedType === 'penghasilan' && (
            <PenghasilanForm
              form={penghasilanForm}
              setForm={setPenghasilanForm}
              sanitize={sanitizeNumber}
            />
          )}
          {selectedType === 'maal' && (
            <MaalForm form={maalForm} setForm={setMaalForm} sanitize={sanitizeNumber} />
          )}

          {/* Calculate Button */}
          {!result && (
            <button
              onClick={handleCalculate}
              disabled={isCalculating}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:text-emerald-400 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Menghitung...
                </>
              ) : (
                <>
                  <Calculator className="w-5 h-5" />
                  Hitung Zakat
                </>
              )}
            </button>
          )}

          {/* Result */}
          {result && (
            <div className="space-y-4">
              <div
                className={`p-5 rounded-xl ${
                  result.wajib_zakat
                    ? 'bg-emerald-900/50 border border-emerald-700'
                    : 'bg-amber-900/50 border border-amber-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  {result.wajib_zakat ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p
                      className={`font-semibold text-lg ${
                        result.wajib_zakat ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      {result.wajib_zakat ? 'Wajib Zakat' : 'Belum Wajib Zakat'}
                    </p>
                    <p className={`text-sm mt-1 ${result.wajib_zakat ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {result.detail?.breakdown || ''}
                    </p>
                  </div>
                </div>
              </div>

              {/* Zakat Amount */}
              <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-xl p-6 text-white text-center">
                <p className="text-emerald-100 text-sm mb-1">Jumlah Zakat yang Harus Dibayar</p>
                <p className="text-4xl font-bold">{result.jumlah_zakat_formatted}</p>
                {selectedType === 'penghasilan' && result.detail?.zakat_per_bulan_formatted && (
                  <p className="text-emerald-200 text-sm mt-2">
                    atau {result.detail.zakat_per_bulan_formatted} per bulan
                  </p>
                )}
              </div>

              {/* Detail Info */}
              {result.total_harta > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-600">
                    <p className="text-xs text-slate-400 font-medium">Total Harta/Penghasilan</p>
                    <p className="text-lg font-bold text-white">{result.total_harta_formatted}</p>
                  </div>
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-600">
                    <p className="text-xs text-amber-400 font-medium">Nisab (85 gram emas)</p>
                    <p className="text-lg font-bold text-amber-300">{result.nisab_formatted}</p>
                  </div>
                </div>
              )}

              {/* Payment CTA */}
              {result.wajib_zakat && result.jumlah_zakat > 0 && (
                <Link
                  to="/pembayaran"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  Bayar Zakat Sekarang
                </Link>
              )}

              {/* Recalculate Button */}
              <button
                onClick={() => setResult(null)}
                className="w-full py-3 border border-slate-600 text-slate-300 font-semibold rounded-xl hover:bg-slate-600 transition-colors"
              >
                Hitung Ulang
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PageHeader() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-emerald-400" />
        </div>
        <h1 className="text-2xl font-bold text-white">Kalkulator Zakat</h1>
      </div>
      <p className="text-sm text-slate-400 ml-[52px]">
        Hitung kewajiban zakat Anda secara akurat berdasarkan nisab dan haul yang berlaku.
      </p>
    </div>
  );
}

function FitrahForm({ form, setForm }) {
  const handleDecrease = () => {
    setForm({ jumlah_jiwa: Math.max(1, form.jumlah_jiwa - 1) });
  };

  const handleIncrease = () => {
    setForm({ jumlah_jiwa: form.jumlah_jiwa + 1 });
  };

  const handleChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    setForm({ jumlah_jiwa: Math.max(1, value) });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">Jumlah Anggota Keluarga</label>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDecrease}
            className="w-12 h-12 rounded-xl border border-slate-600 bg-slate-800 text-white font-bold text-xl hover:bg-slate-600 transition-colors"
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={form.jumlah_jiwa}
            onChange={handleChange}
            onKeyDown={(e) => {
              if (e.key === '-' || e.key === 'e') e.preventDefault();
            }}
            className="flex-1 text-center text-2xl font-bold text-white bg-slate-800 border border-slate-600 rounded-xl py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button
            onClick={handleIncrease}
            className="w-12 h-12 rounded-xl border border-slate-600 bg-slate-800 text-white font-bold text-xl hover:bg-slate-600 transition-colors"
          >
            +
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Harga beras: Rp {CONFIG.HARGA_BERAS_PER_LITER.toLocaleString('id-ID')}/liter × {CONFIG.TAKARAN_FITRAH_LITER}{' '}
          liter per jiwa
        </p>
      </div>
    </div>
  );
}

function PenghasilanForm({ form, setForm, sanitize }) {
  const handleChange = (field, value) => {
    const sanitized = sanitize(value);
    setForm({ ...form, [field]: sanitized });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">Gaji Pokok Bulanan</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Rp</span>
          <input
            type="number"
            min="0"
            placeholder="10000000"
            value={form.gaji_bulanan}
            onChange={(e) => handleChange('gaji_bulanan', e.target.value)}
            onKeyDown={(e) => {
              if (e.key === '-' || e.key === 'e') e.preventDefault();
            }}
            className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">Penghasilan Tambahan (Opsional)</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Rp</span>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={form.penghasilan_lain}
            onChange={(e) => handleChange('penghasilan_lain', e.target.value)}
            onKeyDown={(e) => {
              if (e.key === '-' || e.key === 'e') e.preventDefault();
            }}
            className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">Freelance, bonus, investasi, dll.</p>
      </div>
    </div>
  );
}

function MaalForm({ form, setForm, sanitize }) {
  const handleChange = (field, value) => {
    const sanitized = sanitize(value);
    setForm({ ...form, [field]: sanitized });
  };

  const inputClass =
    'w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none';

  const preventNegative = (e) => {
    if (e.key === '-' || e.key === 'e') e.preventDefault();
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Tabungan</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Rp</span>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.tabungan}
              onChange={(e) => handleChange('tabungan', e.target.value)}
              onKeyDown={preventNegative}
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Investasi</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Rp</span>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.investasi}
              onChange={(e) => handleChange('investasi', e.target.value)}
              onKeyDown={preventNegative}
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Emas (gram)</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={form.emas_gram}
            onChange={(e) => handleChange('emas_gram', e.target.value)}
            onKeyDown={preventNegative}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Perak (gram)</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={form.perak_gram}
            onChange={(e) => handleChange('perak_gram', e.target.value)}
            onKeyDown={preventNegative}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Piutang (bisa ditagih)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Rp</span>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.piutang}
              onChange={(e) => handleChange('piutang', e.target.value)}
              onKeyDown={preventNegative}
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Hutang</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Rp</span>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.hutang}
              onChange={(e) => handleChange('hutang', e.target.value)}
              onKeyDown={preventNegative}
              className={inputClass}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-slate-800 p-4 rounded-xl border border-slate-600">
        <input
          type="checkbox"
          checked={form.sudah_haul}
          onChange={(e) => setForm({ ...form, sudah_haul: e.target.checked })}
          className="w-5 h-5 rounded border-slate-500 bg-slate-700 text-emerald-500 focus:ring-emerald-500"
        />
        <label className="text-sm text-slate-300">
          <span className="font-semibold">Sudah mencapai haul</span> — harta sudah dimiliki selama 1 tahun penuh
        </label>
      </div>
    </div>
  );
}
