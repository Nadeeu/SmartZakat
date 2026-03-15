"""
Modul integrasi dengan Mayar Payment Gateway (Simulasi/Mockup).
Dalam production, ini akan terhubung ke API Mayar yang sebenarnya.
"""
import uuid
from datetime import datetime, timedelta
from models import MayarPaymentRequest, MayarPaymentResponse, ZakatType
from calculator import format_rupiah


# Base URL Mayar (simulasi)
MAYAR_BASE_URL = "https://mayar.id/pay"


def create_mayar_payment_link(
    amount: float,
    customer_name: str,
    zakat_type: ZakatType,
    customer_email: str | None = None,
    description: str | None = None
) -> MayarPaymentResponse:
    """
    Membuat payment link Mayar (simulasi).

    Dalam production, fungsi ini akan:
    1. Memanggil API Mayar dengan kredensial
    2. Membuat invoice/payment link
    3. Mengembalikan URL pembayaran yang valid

    Untuk mockup, kita generate URL dummy yang representatif.
    """
    # Generate unique payment ID
    payment_id = f"ZKT-{uuid.uuid4().hex[:8].upper()}"

    # Nama zakat untuk URL
    zakat_slug = {
        ZakatType.FITRAH: "fitrah",
        ZakatType.PENGHASILAN: "penghasilan",
        ZakatType.MAAL: "maal"
    }.get(zakat_type, "zakat")

    # Generate payment URL
    payment_url = f"{MAYAR_BASE_URL}/zakat-{zakat_slug}-{payment_id.lower()}"

    # Expiry time (24 jam dari sekarang)
    expires_at = datetime.now() + timedelta(hours=24)

    # Generate description jika tidak ada
    if not description:
        zakat_name = {
            ZakatType.FITRAH: "Zakat Fitrah",
            ZakatType.PENGHASILAN: "Zakat Penghasilan",
            ZakatType.MAAL: "Zakat Maal"
        }.get(zakat_type, "Zakat")
        description = f"Pembayaran {zakat_name} - {customer_name}"

    return MayarPaymentResponse(
        success=True,
        payment_url=payment_url,
        payment_id=payment_id,
        amount=amount,
        amount_formatted=format_rupiah(amount),
        zakat_type=zakat_type.value,
        expires_at=expires_at.isoformat(),
        message=f"Payment link berhasil dibuat. Silakan selesaikan pembayaran sebelum {expires_at.strftime('%d %B %Y, %H:%M WIB')}."
    )


def simulate_payment_status(payment_id: str) -> dict:
    """
    Simulasi cek status pembayaran.
    Dalam production, ini akan query ke API Mayar.
    """
    # Untuk simulasi, kita return status random atau pending
    return {
        "payment_id": payment_id,
        "status": "pending",
        "status_message": "Menunggu pembayaran",
        "paid_at": None,
        "payment_method": None
    }


def get_available_payment_methods() -> list[dict]:
    """
    Daftar metode pembayaran yang tersedia di Mayar.
    """
    return [
        {
            "code": "va_bca",
            "name": "Virtual Account BCA",
            "type": "bank_transfer",
            "icon": "🏦"
        },
        {
            "code": "va_mandiri",
            "name": "Virtual Account Mandiri",
            "type": "bank_transfer",
            "icon": "🏦"
        },
        {
            "code": "va_bni",
            "name": "Virtual Account BNI",
            "type": "bank_transfer",
            "icon": "🏦"
        },
        {
            "code": "qris",
            "name": "QRIS",
            "type": "ewallet",
            "icon": "📱"
        },
        {
            "code": "gopay",
            "name": "GoPay",
            "type": "ewallet",
            "icon": "💚"
        },
        {
            "code": "ovo",
            "name": "OVO",
            "type": "ewallet",
            "icon": "💜"
        },
        {
            "code": "dana",
            "name": "DANA",
            "type": "ewallet",
            "icon": "💙"
        }
    ]
