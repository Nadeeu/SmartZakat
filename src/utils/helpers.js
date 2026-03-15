/**
 * Utilitas dan helper functions untuk SmartZakat.
 */

// ══════════════════════════════════════════════════════════════════════════════
// KONFIGURASI HARGA (mirror dari backend untuk mode offline)
// ══════════════════════════════════════════════════════════════════════════════

export const CONFIG = {
  HARGA_EMAS_PER_GRAM: 1_200_000,
  HARGA_BERAS_PER_LITER: 15_000,
  HARGA_PERAK_PER_GRAM: 15_000,
  NISAB_GRAM_EMAS: 85,
  PERSENTASE_ZAKAT: 0.025,
  TAKARAN_FITRAH_LITER: 3.5,
};

export const getNisabRupiah = () => CONFIG.NISAB_GRAM_EMAS * CONFIG.HARGA_EMAS_PER_GRAM;

// ══════════════════════════════════════════════════════════════════════════════
// FORMAT HELPERS
// ══════════════════════════════════════════════════════════════════════════════

export function formatRupiah(amount) {
  if (amount === null || amount === undefined) return 'Rp 0';

  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(2)} M`;
  } else if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(1)} Juta`;
  } else {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  }
}

export function parseRupiahInput(value) {
  // Remove non-numeric characters except dots
  const cleaned = value.replace(/[^\d]/g, '');
  return parseInt(cleaned, 10) || 0;
}

// ══════════════════════════════════════════════════════════════════════════════
// LOCAL CALCULATIONS (untuk mode offline / preview cepat)
// ══════════════════════════════════════════════════════════════════════════════

export function calculateZakatFitrahLocal(jumlahJiwa) {
  const hargaPerJiwa = CONFIG.HARGA_BERAS_PER_LITER * CONFIG.TAKARAN_FITRAH_LITER;
  const totalZakat = jumlahJiwa * hargaPerJiwa;

  return {
    type: 'fitrah',
    wajib_zakat: true,
    jumlah_zakat: totalZakat,
    jumlah_zakat_formatted: formatRupiah(totalZakat),
    detail: {
      jumlah_jiwa: jumlahJiwa,
      harga_per_jiwa: hargaPerJiwa,
      breakdown: `${jumlahJiwa} jiwa × ${CONFIG.TAKARAN_FITRAH_LITER} liter × Rp ${CONFIG.HARGA_BERAS_PER_LITER.toLocaleString('id-ID')}`,
    },
  };
}

export function calculateZakatPenghasilanLocal(gajiBulanan, penghasilanLain = 0) {
  const totalBulanan = gajiBulanan + penghasilanLain;
  const totalTahunan = totalBulanan * 12;
  const nisab = getNisabRupiah();
  const wajibZakat = totalTahunan >= nisab;

  const zakatTahunan = wajibZakat ? totalTahunan * CONFIG.PERSENTASE_ZAKAT : 0;
  const zakatBulanan = wajibZakat ? totalBulanan * CONFIG.PERSENTASE_ZAKAT : 0;

  return {
    type: 'penghasilan',
    wajib_zakat: wajibZakat,
    jumlah_zakat: zakatTahunan,
    jumlah_zakat_formatted: formatRupiah(zakatTahunan),
    total_harta: totalTahunan,
    total_harta_formatted: formatRupiah(totalTahunan),
    nisab,
    nisab_formatted: formatRupiah(nisab),
    detail: {
      gaji_bulanan: gajiBulanan,
      penghasilan_lain: penghasilanLain,
      total_bulanan: totalBulanan,
      total_tahunan: totalTahunan,
      zakat_per_bulan: zakatBulanan,
      zakat_per_bulan_formatted: formatRupiah(zakatBulanan),
    },
  };
}

export function calculateZakatMaalLocal(data) {
  const nilaiEmas = (data.emas_gram || 0) * CONFIG.HARGA_EMAS_PER_GRAM;
  const nilaiPerak = (data.perak_gram || 0) * CONFIG.HARGA_PERAK_PER_GRAM;

  const totalAset =
    (data.tabungan || 0) +
    nilaiEmas +
    nilaiPerak +
    (data.investasi || 0) +
    (data.piutang || 0);

  const totalHartaBersih = totalAset - (data.hutang || 0);
  const nisab = getNisabRupiah();
  const mencapaiNisab = totalHartaBersih >= nisab;
  const wajibZakat = mencapaiNisab && (data.sudah_haul !== false);

  const jumlahZakat = wajibZakat ? totalHartaBersih * CONFIG.PERSENTASE_ZAKAT : 0;

  return {
    type: 'maal',
    wajib_zakat: wajibZakat,
    jumlah_zakat: jumlahZakat,
    jumlah_zakat_formatted: formatRupiah(jumlahZakat),
    total_harta: totalHartaBersih,
    total_harta_formatted: formatRupiah(totalHartaBersih),
    nisab,
    nisab_formatted: formatRupiah(nisab),
    detail: {
      tabungan: data.tabungan || 0,
      nilai_emas: nilaiEmas,
      nilai_perak: nilaiPerak,
      investasi: data.investasi || 0,
      piutang: data.piutang || 0,
      total_aset: totalAset,
      hutang: data.hutang || 0,
      total_harta_bersih: totalHartaBersih,
      mencapai_nisab: mencapaiNisab,
    },
  };
}

// ══════════════════════════════════════════════════════════════════════════════
// BUDGET ANALYSIS (untuk mode offline)
// ══════════════════════════════════════════════════════════════════════════════

export const PROPORSI_IDEAL = {
  kebutuhan_harian: 40,
  zakat_sedekah: 30,
  tabungan_darurat: 30,
};

export function analyzeBudgetLocal(budgetTotal, hariKe = 1) {
  const sisaHari = 30 - hariKe + 1;
  const sedekahHarianRekomendasi = (budgetTotal * 0.3) / 30;

  return {
    proporsi_ideal: PROPORSI_IDEAL,
    proporsi_nominal: {
      kebutuhan_harian: budgetTotal * 0.4,
      zakat_sedekah: budgetTotal * 0.3,
      tabungan_darurat: budgetTotal * 0.3,
    },
    sedekah_harian_rekomendasi: sedekahHarianRekomendasi,
    sedekah_harian_rekomendasi_formatted: formatRupiah(sedekahHarianRekomendasi),
    sisa_hari: sisaHari,
  };
}
