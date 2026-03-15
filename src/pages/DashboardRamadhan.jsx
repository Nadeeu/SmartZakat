import { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Target,
  Calendar,
  Wallet,
  PiggyBank,
  Heart,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { formatRupiah, analyzeBudgetLocal } from '../utils/helpers';

const CHART_COLORS = ['#10b981', '#f59e0b', '#06b6d4'];

export default function DashboardRamadhan() {
  const [budgetTotal, setBudgetTotal] = useState('');
  const [pengeluaranHarian, setPengeluaranHarian] = useState('');
  const [targetSedekah, setTargetSedekah] = useState('');
  const [hariRamadhan, setHariRamadhan] = useState(15);

  const budget = Math.max(0, parseFloat(budgetTotal) || 0);
  const pengeluaran = Math.max(0, parseFloat(pengeluaranHarian) || 0);
  const target = Math.max(0, parseFloat(targetSedekah) || 0);

  const handleNumberInput = (setter) => (e) => {
    const value = e.target.value;
    if (value === '' || (parseFloat(value) >= 0 && !value.includes('-'))) {
      setter(value);
    }
  };

  const preventNegative = (e) => {
    if (e.key === '-' || e.key === 'e') e.preventDefault();
  };

  const analysis = useMemo(() => {
    if (budget <= 0) return null;
    return analyzeBudgetLocal(budget, hariRamadhan);
  }, [budget, hariRamadhan]);

  const pieData = useMemo(() => {
    if (!analysis) return [];
    return [
      { name: 'Kebutuhan Harian', value: 40, nominal: analysis.proporsi_nominal.kebutuhan_harian },
      { name: 'Zakat & Sedekah', value: 30, nominal: analysis.proporsi_nominal.zakat_sedekah },
      { name: 'Tabungan/Darurat', value: 30, nominal: analysis.proporsi_nominal.tabungan_darurat },
    ];
  }, [analysis]);

  const barData = useMemo(() => {
    if (!analysis) return [];
    const sedekahHarian = analysis.proporsi_nominal.zakat_sedekah / 30;
    return Array.from({ length: 30 }, (_, i) => ({
      hari: i + 1,
      sedekah: Math.round(sedekahHarian * (i >= 20 ? 1.2 : 1)),
      status: i + 1 < hariRamadhan ? 'done' : i + 1 === hariRamadhan ? 'today' : 'upcoming',
    }));
  }, [analysis, hariRamadhan]);

  const aiAdvice = useMemo(() => {
    if (!analysis || budget <= 0) return null;

    const batasHarianIdeal = analysis.proporsi_nominal.kebutuhan_harian / 30;
    const sisaHari = analysis.sisa_hari;
    let advice = [];
    let status = 'healthy';

    advice.push(`📊 **Analisis Hari ke-${hariRamadhan} Ramadhan:**\n`);

    if (pengeluaran > 0) {
      if (pengeluaran > batasHarianIdeal * 1.2) {
        status = 'warning';
        const selisih = pengeluaran - batasHarianIdeal;
        advice.push(
          `⚠️ Pengeluaran sahur/buka hari ini (${formatRupiah(pengeluaran)}) cukup tinggi, melebihi batas ideal ${formatRupiah(batasHarianIdeal)}.\n\n` +
            `💡 **Saran:** Kurangi ${formatRupiah(selisih)} besok agar target sedekah di akhir Ramadhan tetap tercapai.`
        );
      } else if (pengeluaran > batasHarianIdeal) {
        status = 'caution';
        advice.push(
          `📝 Pengeluaran hari ini (${formatRupiah(pengeluaran)}) sedikit di atas ideal. Masih aman, tapi perhatikan.`
        );
      } else {
        const hemat = batasHarianIdeal - pengeluaran;
        advice.push(
          `✅ Alhamdulillah! Pengeluaran hari ini (${formatRupiah(pengeluaran)}) di bawah batas ideal. ` +
            `Anda berhemat ${formatRupiah(hemat)} yang bisa ditambahkan ke sedekah!`
        );
      }
    }

    if (target > 0) {
      const sedekahHarianTarget = target / sisaHari;
      advice.push(`\n\n🎯 **Target Sedekah:** ${formatRupiah(target)}`);
      advice.push(`\n📅 Sisa ${sisaHari} hari → sedekah minimal ${formatRupiah(sedekahHarianTarget)}/hari.`);

      if (sedekahHarianTarget > analysis.sedekah_harian_rekomendasi * 1.5) {
        advice.push(
          `\n\n⚡ Target sedekah Anda ambisius! Pertimbangkan untuk menyesuaikan atau cari penghasilan tambahan.`
        );
      }
    } else {
      advice.push(
        `\n\n💝 **Rekomendasi Sedekah Harian:** ${analysis.sedekah_harian_rekomendasi_formatted}\n` +
          `Dengan nominal ini, total sedekah Ramadhan akan mencapai ${formatRupiah(analysis.sedekah_harian_rekomendasi * 30)}.`
      );
    }

    advice.push(`\n\n🌙 *"Sedekah tidak akan mengurangi harta."* - HR. Muslim`);

    return { text: advice.join(''), status };
  }, [analysis, pengeluaran, target, hariRamadhan, budget]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Dashboard Finansial Ramadhan</h1>
        </div>
        <p className="text-sm text-slate-400 ml-[52px]">
          Rencanakan dan pantau budget zakat & sedekah Anda sepanjang Ramadhan.
        </p>
      </div>

      {/* Budget Input Form */}
      <div className="bg-slate-700 rounded-2xl border border-slate-600 p-6 shadow-lg">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-emerald-400" />
          Masukkan Budget Ramadhan Anda
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Budget Total Ramadhan</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">Rp</span>
              <input
                type="number"
                min="0"
                placeholder="10000000"
                value={budgetTotal}
                onChange={handleNumberInput(setBudgetTotal)}
                onKeyDown={preventNegative}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Pengeluaran Harian Hari Ini</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">Rp</span>
              <input
                type="number"
                min="0"
                placeholder="150000"
                value={pengeluaranHarian}
                onChange={handleNumberInput(setPengeluaranHarian)}
                onKeyDown={preventNegative}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Target Sedekah Ramadhan</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">Rp</span>
              <input
                type="number"
                min="0"
                placeholder="3000000"
                value={targetSedekah}
                onChange={handleNumberInput(setTargetSedekah)}
                onKeyDown={preventNegative}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-800 border border-slate-600 rounded-xl text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Hari ke-</label>
            <select
              value={hariRamadhan}
              onChange={(e) => setHariRamadhan(parseInt(e.target.value))}
              className="w-full px-3 py-2.5 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
            >
              {Array.from({ length: 30 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  Hari ke-{i + 1}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      {analysis && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard label="Budget Total" value={formatRupiah(budget)} icon={Wallet} accent="emerald" />
          <SummaryCard
            label="Untuk Zakat & Sedekah"
            value={formatRupiah(analysis.proporsi_nominal.zakat_sedekah)}
            icon={Heart}
            accent="amber"
          />
          <SummaryCard
            label="Sedekah Harian Ideal"
            value={analysis.sedekah_harian_rekomendasi_formatted}
            icon={TrendingUp}
            accent="emerald"
          />
          <SummaryCard label="Sisa Hari Ramadhan" value={`${analysis.sisa_hari} hari`} icon={Calendar} accent="amber" />
        </div>
      )}

      {/* Charts Section */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Pie Chart */}
          <div className="bg-slate-700 rounded-2xl border border-slate-600 p-6 shadow-lg">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-400" />
              Proporsi Ideal Budget
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                    labelLine={false}
                    label={({ value }) => `${value}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name, props) => [`${value}% (${formatRupiah(props.payload.nominal)})`, name]}
                    contentStyle={{ backgroundColor: '#334155', border: 'none', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend wrapperStyle={{ color: '#94a3b8' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {pieData.map((item, index) => (
                <div key={item.name} className="text-center p-2 bg-slate-800 rounded-lg border border-slate-600">
                  <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: CHART_COLORS[index] }} />
                  <p className="text-xs text-slate-400">{item.name}</p>
                  <p className="text-sm font-bold text-white">{formatRupiah(item.nominal)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-slate-700 rounded-2xl border border-slate-600 p-6 shadow-lg">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Rencana Sedekah Harian
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <XAxis dataKey="hari" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={4} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickFormatter={(v) => `${v / 1000}k`} />
                  <Tooltip
                    formatter={(value) => [formatRupiah(value), 'Sedekah']}
                    labelFormatter={(label) => `Hari ke-${label}`}
                    contentStyle={{ backgroundColor: '#334155', border: 'none', borderRadius: '8px' }}
                  />
                  <Bar dataKey="sedekah" radius={[4, 4, 0, 0]}>
                    {barData.map((entry) => (
                      <Cell
                        key={entry.hari}
                        fill={entry.status === 'done' ? '#10b981' : entry.status === 'today' ? '#f59e0b' : '#475569'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-emerald-500" />
                <span className="text-slate-400">Sudah</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-amber-500" />
                <span className="text-slate-400">Hari ini</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-slate-600" />
                <span className="text-slate-400">Akan datang</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Advice Section */}
      {aiAdvice && (
        <div
          className={`rounded-2xl border p-6 ${
            aiAdvice.status === 'warning'
              ? 'bg-amber-900/30 border-amber-700'
              : aiAdvice.status === 'caution'
                ? 'bg-yellow-900/30 border-yellow-700'
                : 'bg-emerald-900/30 border-emerald-700'
          }`}
        >
          <div className="flex items-start gap-3">
            {aiAdvice.status === 'warning' ? (
              <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0" />
            ) : (
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
            )}
            <div>
              <h3 className={`font-bold mb-2 ${aiAdvice.status === 'warning' ? 'text-amber-300' : 'text-emerald-300'}`}>
                💡 AI Financial Advisor
              </h3>
              <div
                className={`text-sm leading-relaxed whitespace-pre-line ${
                  aiAdvice.status === 'warning' ? 'text-amber-200' : 'text-emerald-200'
                }`}
              >
                {aiAdvice.text}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!analysis && (
        <div className="bg-slate-700 rounded-2xl border border-slate-600 p-12 text-center shadow-lg">
          <PiggyBank className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">Mulai Rencanakan Budget Ramadhan</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Masukkan budget total Ramadhan Anda di atas untuk melihat visualisasi proporsi ideal dan mendapatkan saran
            AI untuk pengelolaan zakat & sedekah.
          </p>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, icon: Icon, accent }) {
  return (
    <div className="bg-slate-700 rounded-2xl border border-slate-600 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</span>
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            accent === 'amber' ? 'bg-amber-900/50 text-amber-400' : 'bg-emerald-900/50 text-emerald-400'
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  );
}
