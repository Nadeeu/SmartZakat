"""
Konfigurasi variabel harga yang mudah diubah.
Data ini bisa diambil dari API harga emas real-time di production.
"""

# ══════════════════════════════════════════════════════════════════════════════
# HARGA REFERENSI (mudah diubah sesuai kondisi pasar)
# ══════════════════════════════════════════════════════════════════════════════

# Harga emas per gram (Rupiah)
HARGA_EMAS_PER_GRAM = 1_200_000

# Harga beras per liter (Rupiah) - Beras kualitas menengah
HARGA_BERAS_PER_LITER = 15_000

# ══════════════════════════════════════════════════════════════════════════════
# NISAB & KONSTANTA ZAKAT
# ══════════════════════════════════════════════════════════════════════════════

# Nisab zakat maal & penghasilan = 85 gram emas
NISAB_GRAM_EMAS = 85

# Persentase zakat
PERSENTASE_ZAKAT = 0.025  # 2.5%

# Takaran zakat fitrah per orang (dalam liter beras)
TAKARAN_FITRAH_LITER = 3.5

# Hitung nilai nisab dalam Rupiah
def get_nisab_rupiah():
    return NISAB_GRAM_EMAS * HARGA_EMAS_PER_GRAM
