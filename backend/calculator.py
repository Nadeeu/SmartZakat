"""
Modul kalkulasi zakat berdasarkan fiqih Islam.
Mendukung: Zakat Fitrah, Zakat Penghasilan, Zakat Maal (Harta).
"""
from config import (
    HARGA_EMAS_PER_GRAM,
    HARGA_BERAS_PER_LITER,
    NISAB_GRAM_EMAS,
    PERSENTASE_ZAKAT,
    TAKARAN_FITRAH_LITER,
    get_nisab_rupiah
)
from models import (
    ZakatType,
    ZakatFitrahRequest,
    ZakatPenghasilanRequest,
    ZakatMaalRequest,
    ZakatCalculationResult
)

# Harga perak per gram (rata-rata)
HARGA_PERAK_PER_GRAM = 15_000


def format_rupiah(amount: float) -> str:
    """Format angka ke format Rupiah Indonesia."""
    if amount >= 1_000_000_000:
        return f"Rp {amount/1_000_000_000:,.2f} M"
    elif amount >= 1_000_000:
        return f"Rp {amount/1_000_000:,.1f} Juta"
    else:
        return f"Rp {amount:,.0f}".replace(",", ".")


def calculate_zakat_fitrah(data: ZakatFitrahRequest) -> ZakatCalculationResult:
    """
    Hitung zakat fitrah.
    Formula: Jumlah jiwa × Harga beras per liter × 3.5 liter
    """
    jumlah_jiwa = data.jumlah_jiwa
    harga_per_jiwa = HARGA_BERAS_PER_LITER * TAKARAN_FITRAH_LITER
    total_zakat = jumlah_jiwa * harga_per_jiwa

    return ZakatCalculationResult(
        type=ZakatType.FITRAH,
        wajib_zakat=True,  # Zakat fitrah wajib bagi setiap muslim
        jumlah_zakat=total_zakat,
        jumlah_zakat_formatted=format_rupiah(total_zakat),
        total_harta=0,  # Tidak relevan untuk fitrah
        total_harta_formatted="-",
        nisab=0,  # Tidak ada nisab untuk fitrah
        nisab_formatted="-",
        keterangan=f"Zakat fitrah untuk {jumlah_jiwa} jiwa dengan harga beras Rp {HARGA_BERAS_PER_LITER:,}/liter.",
        detail={
            "jumlah_jiwa": jumlah_jiwa,
            "harga_beras_per_liter": HARGA_BERAS_PER_LITER,
            "takaran_per_jiwa_liter": TAKARAN_FITRAH_LITER,
            "harga_per_jiwa": harga_per_jiwa,
            "breakdown": f"{jumlah_jiwa} jiwa × {TAKARAN_FITRAH_LITER} liter × Rp {HARGA_BERAS_PER_LITER:,}"
        }
    )


def calculate_zakat_penghasilan(data: ZakatPenghasilanRequest) -> ZakatCalculationResult:
    """
    Hitung zakat penghasilan.
    Wajib jika total penghasilan setahun ≥ nisab (85 gram emas).
    Zakat = 2.5% dari total penghasilan.
    """
    penghasilan_bulanan = data.gaji_bulanan + data.penghasilan_lain
    penghasilan_tahunan = penghasilan_bulanan * 12
    nisab = get_nisab_rupiah()

    wajib_zakat = penghasilan_tahunan >= nisab

    if wajib_zakat:
        zakat_tahunan = penghasilan_tahunan * PERSENTASE_ZAKAT
        zakat_bulanan = penghasilan_bulanan * PERSENTASE_ZAKAT
        keterangan = f"Penghasilan tahunan Anda ({format_rupiah(penghasilan_tahunan)}) melebihi nisab. Wajib zakat 2.5%."
    else:
        zakat_tahunan = 0
        zakat_bulanan = 0
        selisih = nisab - penghasilan_tahunan
        keterangan = f"Penghasilan tahunan Anda belum mencapai nisab. Kurang {format_rupiah(selisih)} untuk wajib zakat."

    return ZakatCalculationResult(
        type=ZakatType.PENGHASILAN,
        wajib_zakat=wajib_zakat,
        jumlah_zakat=zakat_tahunan,
        jumlah_zakat_formatted=format_rupiah(zakat_tahunan),
        total_harta=penghasilan_tahunan,
        total_harta_formatted=format_rupiah(penghasilan_tahunan),
        nisab=nisab,
        nisab_formatted=format_rupiah(nisab),
        keterangan=keterangan,
        detail={
            "gaji_bulanan": data.gaji_bulanan,
            "penghasilan_lain": data.penghasilan_lain,
            "total_bulanan": penghasilan_bulanan,
            "total_tahunan": penghasilan_tahunan,
            "zakat_per_bulan": zakat_bulanan,
            "zakat_per_bulan_formatted": format_rupiah(zakat_bulanan),
            "nisab_gram_emas": NISAB_GRAM_EMAS,
            "harga_emas_per_gram": HARGA_EMAS_PER_GRAM
        }
    )


def calculate_zakat_maal(data: ZakatMaalRequest) -> ZakatCalculationResult:
    """
    Hitung zakat maal (harta).
    Wajib jika total harta ≥ nisab (85 gram emas) DAN sudah haul (1 tahun).
    Zakat = 2.5% dari total harta bersih.
    """
    # Konversi emas dan perak ke Rupiah
    nilai_emas = data.emas_gram * HARGA_EMAS_PER_GRAM
    nilai_perak = data.perak_gram * HARGA_PERAK_PER_GRAM

    # Total harta
    total_aset = (
        data.tabungan +
        nilai_emas +
        nilai_perak +
        data.investasi +
        data.piutang
    )

    # Total harta bersih (dikurangi hutang)
    total_harta_bersih = total_aset - data.hutang

    nisab = get_nisab_rupiah()
    mencapai_nisab = total_harta_bersih >= nisab

    # Cek syarat wajib zakat
    wajib_zakat = mencapai_nisab and data.sudah_haul

    if wajib_zakat:
        jumlah_zakat = total_harta_bersih * PERSENTASE_ZAKAT
        keterangan = f"Harta bersih Anda ({format_rupiah(total_harta_bersih)}) melebihi nisab dan sudah haul. Wajib zakat 2.5%."
    elif not mencapai_nisab:
        jumlah_zakat = 0
        selisih = nisab - total_harta_bersih
        keterangan = f"Harta bersih Anda belum mencapai nisab. Kurang {format_rupiah(selisih)} untuk wajib zakat."
    else:
        jumlah_zakat = 0
        keterangan = "Harta Anda sudah mencapai nisab, namun belum mencapai haul (1 tahun kepemilikan)."

    return ZakatCalculationResult(
        type=ZakatType.MAAL,
        wajib_zakat=wajib_zakat,
        jumlah_zakat=jumlah_zakat,
        jumlah_zakat_formatted=format_rupiah(jumlah_zakat),
        total_harta=total_harta_bersih,
        total_harta_formatted=format_rupiah(total_harta_bersih),
        nisab=nisab,
        nisab_formatted=format_rupiah(nisab),
        keterangan=keterangan,
        detail={
            "tabungan": data.tabungan,
            "emas_gram": data.emas_gram,
            "nilai_emas": nilai_emas,
            "perak_gram": data.perak_gram,
            "nilai_perak": nilai_perak,
            "investasi": data.investasi,
            "piutang": data.piutang,
            "total_aset": total_aset,
            "hutang": data.hutang,
            "total_harta_bersih": total_harta_bersih,
            "sudah_haul": data.sudah_haul,
            "mencapai_nisab": mencapai_nisab,
            "nisab_gram_emas": NISAB_GRAM_EMAS,
            "harga_emas_per_gram": HARGA_EMAS_PER_GRAM
        }
    )


def calculate_zakat(zakat_type: ZakatType, data: dict) -> ZakatCalculationResult:
    """
    Fungsi utama untuk menghitung zakat berdasarkan tipe.
    Unified interface sesuai spesifikasi: calculate_zakat(type, data)
    """
    if zakat_type == ZakatType.FITRAH:
        request = ZakatFitrahRequest(**data)
        return calculate_zakat_fitrah(request)

    elif zakat_type == ZakatType.PENGHASILAN:
        request = ZakatPenghasilanRequest(**data)
        return calculate_zakat_penghasilan(request)

    elif zakat_type == ZakatType.MAAL:
        request = ZakatMaalRequest(**data)
        return calculate_zakat_maal(request)

    else:
        raise ValueError(f"Tipe zakat tidak dikenal: {zakat_type}")
