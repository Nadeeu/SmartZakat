"""
SmartZakat Backend API
FastAPI application untuk kalkulasi zakat, AI advisor, dan integrasi Mayar.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from models import (
    ZakatType,
    ZakatFitrahRequest,
    ZakatPenghasilanRequest,
    ZakatMaalRequest,
    UnifiedZakatRequest,
    ZakatCalculationResult,
    BudgetRamadhanRequest,
    BudgetAnalysisResult,
    MayarPaymentRequest,
    MayarPaymentResponse
)
from calculator import (
    calculate_zakat,
    calculate_zakat_fitrah,
    calculate_zakat_penghasilan,
    calculate_zakat_maal,
    format_rupiah
)
from ai_advisor import analyze_budget, get_daily_sedekah_plan
from mayar_integration import (
    create_mayar_payment_link,
    simulate_payment_status,
    get_available_payment_methods
)
from config import (
    HARGA_EMAS_PER_GRAM,
    HARGA_BERAS_PER_LITER,
    NISAB_GRAM_EMAS,
    get_nisab_rupiah
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🌙 SmartZakat API started!")
    print(f"📊 Harga emas: Rp {HARGA_EMAS_PER_GRAM:,}/gram")
    print(f"🌾 Harga beras: Rp {HARGA_BERAS_PER_LITER:,}/liter")
    print(f"💰 Nisab: {format_rupiah(get_nisab_rupiah())}")
    yield
    # Shutdown
    print("SmartZakat API stopped.")


app = FastAPI(
    title="SmartZakat API",
    description="API untuk kalkulasi zakat, AI financial advisor, dan integrasi payment gateway Mayar",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware untuk frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ══════════════════════════════════════════════════════════════════════════════
# ROOT & INFO ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@app.get("/")
async def root():
    """Root endpoint dengan informasi API."""
    return {
        "name": "SmartZakat API",
        "version": "1.0.0",
        "description": "Asisten Cerdas Pengelola Zakat & Sedekah",
        "endpoints": {
            "docs": "/docs",
            "zakat": "/api/zakat/*",
            "advisor": "/api/advisor/*",
            "payment": "/api/payment/*"
        }
    }


@app.get("/api/config")
async def get_config():
    """Mendapatkan konfigurasi harga terkini."""
    return {
        "harga_emas_per_gram": HARGA_EMAS_PER_GRAM,
        "harga_emas_formatted": format_rupiah(HARGA_EMAS_PER_GRAM),
        "harga_beras_per_liter": HARGA_BERAS_PER_LITER,
        "harga_beras_formatted": format_rupiah(HARGA_BERAS_PER_LITER),
        "nisab_gram_emas": NISAB_GRAM_EMAS,
        "nisab_rupiah": get_nisab_rupiah(),
        "nisab_formatted": format_rupiah(get_nisab_rupiah())
    }


# ══════════════════════════════════════════════════════════════════════════════
# ZAKAT CALCULATION ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@app.post("/api/zakat/calculate", response_model=ZakatCalculationResult)
async def unified_calculate_zakat(request: UnifiedZakatRequest):
    """
    Endpoint utama untuk menghitung semua jenis zakat.
    Sesuai spesifikasi: calculate_zakat(type, data)
    """
    try:
        result = calculate_zakat(request.type, request.data)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error perhitungan: {str(e)}")


@app.post("/api/zakat/fitrah", response_model=ZakatCalculationResult)
async def calc_zakat_fitrah(request: ZakatFitrahRequest):
    """Hitung zakat fitrah berdasarkan jumlah jiwa."""
    return calculate_zakat_fitrah(request)


@app.post("/api/zakat/penghasilan", response_model=ZakatCalculationResult)
async def calc_zakat_penghasilan(request: ZakatPenghasilanRequest):
    """Hitung zakat penghasilan berdasarkan gaji dan pendapatan tambahan."""
    return calculate_zakat_penghasilan(request)


@app.post("/api/zakat/maal", response_model=ZakatCalculationResult)
async def calc_zakat_maal(request: ZakatMaalRequest):
    """Hitung zakat maal (harta) berdasarkan total aset."""
    return calculate_zakat_maal(request)


# ══════════════════════════════════════════════════════════════════════════════
# AI ADVISOR ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@app.post("/api/advisor/analyze", response_model=BudgetAnalysisResult)
async def analyze_ramadhan_budget(request: BudgetRamadhanRequest):
    """Analisis budget Ramadhan dan dapatkan saran AI."""
    try:
        return analyze_budget(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analisis: {str(e)}")


@app.get("/api/advisor/sedekah-plan")
async def get_sedekah_plan(budget: float, hari_mulai: int = 1):
    """Dapatkan rencana sedekah harian selama Ramadhan."""
    if budget <= 0:
        raise HTTPException(status_code=400, detail="Budget harus lebih dari 0")
    if hari_mulai < 1 or hari_mulai > 30:
        raise HTTPException(status_code=400, detail="Hari harus antara 1-30")

    return {
        "budget_total": budget,
        "budget_formatted": format_rupiah(budget),
        "hari_mulai": hari_mulai,
        "plan": get_daily_sedekah_plan(budget, hari_mulai)
    }


# ══════════════════════════════════════════════════════════════════════════════
# MAYAR PAYMENT ENDPOINTS
# ══════════════════════════════════════════════════════════════════════════════

@app.post("/api/payment/create-link", response_model=MayarPaymentResponse)
async def create_payment_link(request: MayarPaymentRequest):
    """
    Buat payment link Mayar untuk pembayaran zakat.
    (Simulasi - dalam production akan terhubung ke API Mayar)
    """
    try:
        return create_mayar_payment_link(
            amount=request.amount,
            customer_name=request.customer_name,
            zakat_type=request.zakat_type,
            customer_email=request.customer_email,
            description=request.description
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error membuat payment link: {str(e)}")


@app.get("/api/payment/status/{payment_id}")
async def check_payment_status(payment_id: str):
    """Cek status pembayaran (simulasi)."""
    return simulate_payment_status(payment_id)


@app.get("/api/payment/methods")
async def get_payment_methods():
    """Dapatkan daftar metode pembayaran yang tersedia."""
    return {
        "methods": get_available_payment_methods()
    }


# ══════════════════════════════════════════════════════════════════════════════
# RUN SERVER
# ══════════════════════════════════════════════════════════════════════════════

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
