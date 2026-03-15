import { useState, useRef, useEffect } from 'react';
import { BotMessageSquare, Send, Sparkles, User, Loader2 } from 'lucide-react';
import { formatRupiah, CONFIG, getNisabRupiah } from '../utils/helpers';

const samplePrompts = [
  'Berapa zakat maal saya jika penghasilan Rp 10 juta/bulan?',
  'Buatkan rencana sedekah harian selama Ramadhan',
  'Bagaimana cara menghitung nisab emas tahun ini?',
  'Saran alokasi sedekah tanpa mengganggu arus kas',
];

const generateAIResponse = (question) => {
  const q = question.toLowerCase();

  if (q.includes('nisab') || q.includes('emas')) {
    return `**Nisab Emas Tahun Ini:**

Nisab zakat adalah batas minimum harta yang wajib dizakati. Berdasarkan standar 85 gram emas:

- Harga emas saat ini: **${formatRupiah(CONFIG.HARGA_EMAS_PER_GRAM)}/gram**
- Nisab = 85 gram × ${formatRupiah(CONFIG.HARGA_EMAS_PER_GRAM)}
- **Nisab = ${formatRupiah(getNisabRupiah())}**

Jika total harta bersih Anda melebihi ${formatRupiah(getNisabRupiah())} dan sudah mencapai haul (1 tahun), maka Anda wajib mengeluarkan zakat sebesar **2.5%** dari total harta tersebut.

🌙 *Tips: Pantau harga emas secara berkala karena dapat berubah setiap saat.*`;
  }

  if (q.includes('penghasilan') || q.includes('gaji') || q.includes('10 juta')) {
    const gaji = 10_000_000;
    const tahunan = gaji * 12;
    const nisab = getNisabRupiah();
    const wajib = tahunan >= nisab;
    const zakat = wajib ? tahunan * 0.025 : 0;
    const zakatBulanan = zakat / 12;

    return `**Perhitungan Zakat Penghasilan Rp 10 Juta/Bulan:**

📊 **Analisis:**
- Penghasilan bulanan: ${formatRupiah(gaji)}
- Penghasilan tahunan: ${formatRupiah(tahunan)}
- Nisab (85 gram emas): ${formatRupiah(nisab)}

${wajib ? '✅' : '❌'} **Status:** ${wajib ? 'Wajib Zakat' : 'Belum Wajib Zakat'}

${wajib ? `**Kewajiban Zakat:**
- Zakat per tahun: **${formatRupiah(zakat)}**
- Zakat per bulan: **${formatRupiah(zakatBulanan)}**

💡 *Saran: Sisihkan ${formatRupiah(zakatBulanan)} setiap bulan agar tidak memberatkan di akhir tahun.*` : `Penghasilan tahunan Anda belum mencapai nisab. Namun, Anda tetap bisa bersedekah sesuai kemampuan.`}`;
  }

  if (q.includes('rencana sedekah') || q.includes('sedekah harian')) {
    return `**Rencana Sedekah Harian Ramadhan:**

Berikut rekomendasi proporsi sedekah untuk Ramadhan yang tidak mengganggu arus kas:

🗓️ **Strategi 30 Hari Ramadhan:**

**Minggu 1-2 (Hari 1-14):** Nominal standar
- Fokus beradaptasi dengan ritme Ramadhan
- Sedekah sesuai kemampuan dasar

**Minggu 3 (Hari 15-20):** Peningkatan bertahap
- Tingkatkan 10-15% dari minggu sebelumnya
- Mulai pantau sisa budget

**10 Hari Terakhir (Hari 21-30):** Maksimalkan!
- Tingkatkan hingga 20-30%
- Perbanyak sedekah di malam-malam ganjil

💰 **Contoh Budget Rp 3 Juta untuk Sedekah:**
- Hari 1-14: Rp 75.000/hari = Rp 1.050.000
- Hari 15-20: Rp 90.000/hari = Rp 540.000
- Hari 21-30: Rp 141.000/hari = Rp 1.410.000

🌙 *"Sedekah di bulan Ramadhan pahalanya berlipat ganda."*`;
  }

  if (q.includes('arus kas') || q.includes('alokasi')) {
    return `**Saran Alokasi Sedekah Tanpa Mengganggu Arus Kas:**

📊 **Proporsi Ideal Budget Ramadhan:**
- 40% → Kebutuhan harian (sahur, buka, belanja)
- 30% → Zakat & Sedekah
- 30% → Tabungan/Dana darurat

💡 **Tips Praktis:**

1. **Pisahkan rekening/dompet**
   Buat rekening atau amplop khusus untuk dana sedekah

2. **Otomatisasi**
   Set auto-transfer ke rekening sedekah setiap gajian

3. **Mulai dari yang kecil**
   Lebih baik konsisten Rp 10.000/hari daripada Rp 1 juta di akhir

4. **Manfaatkan diskon Ramadhan**
   Hemat belanja, alihkan selisihnya ke sedekah

5. **Review mingguan**
   Evaluasi pengeluaran setiap Jumat, sesuaikan rencana

⚠️ **Yang Harus Dihindari:**
- Berutang untuk sedekah
- Mengabaikan kebutuhan pokok keluarga
- Memaksakan di luar kemampuan

🌙 *"Tangan di atas lebih baik dari tangan di bawah."* - HR. Bukhari`;
  }

  return `Terima kasih atas pertanyaannya!

Saya adalah AI Financial Advisor SmartZakat yang siap membantu Anda dengan:

1. **Perhitungan Zakat** - Fitrah, Penghasilan, dan Maal
2. **Perencanaan Sedekah** - Rencana harian & bulanan
3. **Tips Finansial Ramadhan** - Mengelola budget dengan bijak
4. **Informasi Nisab & Haul** - Syarat wajib zakat

Silakan ajukan pertanyaan spesifik, misalnya:
- "Berapa zakat penghasilan saya dengan gaji Rp 15 juta?"
- "Bagaimana cara merencanakan sedekah harian?"
- "Apa syarat wajib zakat maal?"

🌙 *Semoga Ramadhan Anda penuh berkah!*`;
};

export default function AIAdvisor() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Assalamu'alaikum! 🌙

Saya **SmartZakat AI**, asisten cerdas yang siap membantu Anda mengelola zakat dan sedekah selama Ramadhan.

Anda bisa bertanya tentang:
- Perhitungan zakat (Fitrah, Penghasilan, Maal)
- Perencanaan sedekah harian
- Tips mengelola finansial Ramadhan

Silakan ketik pertanyaan atau pilih salah satu topik di bawah!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(text);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handlePromptClick = (prompt) => {
    handleSend(prompt);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center">
            <BotMessageSquare className="w-5 h-5 text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">AI Financial Advisor</h1>
        </div>
        <p className="text-sm text-slate-400 ml-[52px]">
          Dapatkan saran personal untuk zakat, sedekah, dan perencanaan finansial Ramadhan Anda.
        </p>
      </div>

      {/* AI Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-2xl p-5 text-white">
          <Sparkles className="w-7 h-7 text-amber-300 mb-2" />
          <h3 className="font-bold mb-1">Saran Sedekah Harian</h3>
          <p className="text-sm text-emerald-100 leading-relaxed">
            AI akan menganalisis kondisi finansial dan memberikan rekomendasi sedekah optimal.
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-2xl p-5 text-white">
          <BotMessageSquare className="w-7 h-7 text-amber-300 mb-2" />
          <h3 className="font-bold mb-1">Konsultasi Zakat</h3>
          <p className="text-sm text-emerald-100 leading-relaxed">
            Tanyakan tentang perhitungan zakat, nisab, haul, dan distribusi yang sesuai syariat.
          </p>
        </div>
      </div>

      {/* Chat Interface */}
      <div
        className="bg-slate-700 rounded-2xl border border-slate-600 overflow-hidden flex flex-col shadow-lg"
        style={{ height: '500px' }}
      >
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-emerald-600' : 'bg-gradient-to-br from-amber-400 to-amber-500'
                }`}
              >
                {msg.role === 'user' ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <BotMessageSquare className="w-4 h-4 text-slate-900" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-200'
                }`}
              >
                <div
                  className="text-sm leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{
                    __html: msg.content
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/\*(.*?)\*/g, '<em>$1</em>'),
                  }}
                />
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center flex-shrink-0">
                <BotMessageSquare className="w-4 h-4 text-slate-900" />
              </div>
              <div className="bg-slate-800 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-1">
                  <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                  <span className="text-sm text-slate-400">Sedang mengetik...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Sample Prompts */}
        {messages.length === 1 && (
          <div className="px-5 pb-3">
            <p className="text-xs text-slate-400 mb-2">Coba tanyakan:</p>
            <div className="grid grid-cols-2 gap-2">
              {samplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handlePromptClick(prompt)}
                  className="text-left text-xs bg-slate-800 hover:bg-slate-600 text-slate-300 rounded-xl px-3 py-2.5 transition-colors border border-slate-600"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Input */}
        <div className="border-t border-slate-600 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3 bg-slate-800 rounded-xl px-4 py-2.5 border border-slate-600"
          >
            <input
              type="text"
              placeholder="Tanyakan tentang zakat dan sedekah..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
              className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-slate-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-slate-500 text-center mt-2">
            AI Advisor memberikan saran berdasarkan aturan fiqih zakat standar
          </p>
        </div>
      </div>
    </div>
  );
}
