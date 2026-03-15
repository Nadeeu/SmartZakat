"""
Pydantic models untuk validasi request/response API.
"""
from pydantic import BaseModel, Field
from typing import Optional, Literal
from enum import Enum


class ZakatType(str, Enum):
    FITRAH = "fitrah"
    PENGHASILAN = "penghasilan"
    MAAL = "maal"


# ══════════════════════════════════════════════════════════════════════════════
# REQUEST MODELS
# ══════════════════════════════════════════════════════════════════════════════

class ZakatFitrahRequest(BaseModel):
    """Input untuk perhitungan zakat fitrah"""
    jumlah_jiwa: int = Field(..., ge=1, description="Jumlah anggota keluarga")


class ZakatPenghasilanRequest(BaseModel):
    """Input untuk perhitungan zakat penghasilan"""
    gaji_bulanan: float = Field(..., ge=0, description="Gaji pokok bulanan")
    penghasilan_lain: float = Field(0, ge=0, description="Penghasilan tambahan bulanan")


class ZakatMaalRequest(BaseModel):
    """Input untuk perhitungan zakat maal (harta)"""
    tabungan: float = Field(0, ge=0, description="Total tabungan di bank")
    emas_gram: float = Field(0, ge=0, description="Berat emas dalam gram")
    perak_gram: float = Field(0, ge=0, description="Berat perak dalam gram")
    investasi: float = Field(0, ge=0, description="Nilai investasi (saham, reksadana, dll)")
    piutang: float = Field(0, ge=0, description="Piutang yang bisa ditagih")
    hutang: float = Field(0, ge=0, description="Hutang yang harus dibayar")
    sudah_haul: bool = Field(True, description="Apakah sudah mencapai haul (1 tahun)")


class UnifiedZakatRequest(BaseModel):
    """Request untuk calculate_zakat() dengan tipe dinamis"""
    type: ZakatType
    data: dict


# ══════════════════════════════════════════════════════════════════════════════
# RESPONSE MODELS
# ══════════════════════════════════════════════════════════════════════════════

class ZakatCalculationResult(BaseModel):
    """Hasil perhitungan zakat"""
    type: ZakatType
    wajib_zakat: bool
    jumlah_zakat: float
    jumlah_zakat_formatted: str
    total_harta: float
    total_harta_formatted: str
    nisab: float
    nisab_formatted: str
    keterangan: str
    detail: dict


# ══════════════════════════════════════════════════════════════════════════════
# BUDGET & AI ADVISOR MODELS
# ══════════════════════════════════════════════════════════════════════════════

class BudgetRamadhanRequest(BaseModel):
    """Input budget untuk Ramadhan planner"""
    budget_total: float = Field(..., ge=0, description="Total budget Ramadhan")
    pengeluaran_harian: Optional[float] = Field(None, ge=0, description="Pengeluaran harian saat ini")
    target_sedekah: Optional[float] = Field(None, ge=0, description="Target sedekah di akhir Ramadhan")
    hari_ramadhan_ke: int = Field(1, ge=1, le=30, description="Hari ke berapa Ramadhan")


class BudgetAnalysisResult(BaseModel):
    """Hasil analisis budget dan saran AI"""
    proporsi_ideal: dict
    proporsi_nominal: dict
    ai_advice: str
    sedekah_harian_rekomendasi: float
    sedekah_harian_rekomendasi_formatted: str
    sisa_hari: int
    status: str


# ══════════════════════════════════════════════════════════════════════════════
# MAYAR PAYMENT MODELS
# ══════════════════════════════════════════════════════════════════════════════

class MayarPaymentRequest(BaseModel):
    """Request untuk membuat payment link Mayar"""
    amount: float = Field(..., gt=0, description="Jumlah pembayaran")
    customer_name: str = Field(..., min_length=1, description="Nama pembayar zakat")
    customer_email: Optional[str] = Field(None, description="Email pembayar")
    zakat_type: ZakatType
    description: Optional[str] = None


class MayarPaymentResponse(BaseModel):
    """Response dari pembuatan payment link"""
    success: bool
    payment_url: str
    payment_id: str
    amount: float
    amount_formatted: str
    zakat_type: str
    expires_at: str
    message: str
