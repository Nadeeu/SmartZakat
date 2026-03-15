"""
AI Financial Advisor untuk analisis budget Ramadhan.
Memberikan saran proporsi sedekah yang optimal tanpa mengganggu arus kas.
"""
from models import BudgetRamadhanRequest, BudgetAnalysisResult
from calculator import format_rupiah


# Proporsi ideal menurut panduan finansial Islami
PROPORSI_IDEAL = {
    "kebutuhan_harian": 0.40,  # 40% untuk makan sahur/buka, kebutuhan harian
    "zakat_sedekah": 0.30,     # 30% untuk zakat dan sedekah
    "tabungan_darurat": 0.30   # 30% untuk tabungan/dana darurat
}


def analyze_budget(data: BudgetRamadhanRequest) -> BudgetAnalysisResult:
    """
    Analisis budget Ramadhan dan berikan rekomendasi AI.
    """
    budget = data.budget_total
    hari_sekarang = data.hari_ramadhan_ke
    sisa_hari = 30 - hari_sekarang + 1  # Termasuk hari ini

    # Hitung proporsi nominal
    proporsi_nominal = {
        "kebutuhan_harian": budget * PROPORSI_IDEAL["kebutuhan_harian"],
        "zakat_sedekah": budget * PROPORSI_IDEAL["zakat_sedekah"],
        "tabungan_darurat": budget * PROPORSI_IDEAL["tabungan_darurat"]
    }

    # Rekomendasi sedekah harian
    alokasi_sedekah_total = proporsi_nominal["zakat_sedekah"]
    sedekah_harian_rekomendasi = alokasi_sedekah_total / 30

    # Generate AI advice berdasarkan kondisi
    ai_advice = generate_ai_advice(
        budget=budget,
        pengeluaran_harian=data.pengeluaran_harian,
        target_sedekah=data.target_sedekah,
        hari_ke=hari_sekarang,
        sisa_hari=sisa_hari,
        sedekah_harian_ideal=sedekah_harian_rekomendasi
    )

    # Tentukan status
    if data.pengeluaran_harian and data.pengeluaran_harian > (proporsi_nominal["kebutuhan_harian"] / 30):
        status = "warning"
    else:
        status = "healthy"

    return BudgetAnalysisResult(
        proporsi_ideal={
            "kebutuhan_harian": int(PROPORSI_IDEAL["kebutuhan_harian"] * 100),
            "zakat_sedekah": int(PROPORSI_IDEAL["zakat_sedekah"] * 100),
            "tabungan_darurat": int(PROPORSI_IDEAL["tabungan_darurat"] * 100)
        },
        proporsi_nominal={
            "kebutuhan_harian": proporsi_nominal["kebutuhan_harian"],
            "zakat_sedekah": proporsi_nominal["zakat_sedekah"],
            "tabungan_darurat": proporsi_nominal["tabungan_darurat"]
        },
        ai_advice=ai_advice,
        sedekah_harian_rekomendasi=sedekah_harian_rekomendasi,
        sedekah_harian_rekomendasi_formatted=format_rupiah(sedekah_harian_rekomendasi),
        sisa_hari=sisa_hari,
        status=status
    )


def generate_ai_advice(
    budget: float,
    pengeluaran_harian: float | None,
    target_sedekah: float | None,
    hari_ke: int,
    sisa_hari: int,
    sedekah_harian_ideal: float
) -> str:
    """
    Generate saran AI yang dinamis berdasarkan kondisi finansial pengguna.
    """
    advice_parts = []

    # Salam pembuka
    advice_parts.append(f"📊 **Analisis Hari ke-{hari_ke} Ramadhan:**\n")

    # Analisis pengeluaran harian
    if pengeluaran_harian is not None:
        batas_harian_ideal = (budget * PROPORSI_IDEAL["kebutuhan_harian"]) / 30

        if pengeluaran_harian > batas_harian_ideal * 1.2:
            # Pengeluaran terlalu tinggi (>120% ideal)
            selisih = pengeluaran_harian - batas_harian_ideal
            advice_parts.append(
                f"⚠️ Pengeluaran sahur/buka hari ini ({format_rupiah(pengeluaran_harian)}) "
                f"cukup tinggi, melebihi batas ideal {format_rupiah(batas_harian_ideal)}.\n\n"
                f"💡 **Saran:** Kurangi {format_rupiah(selisih)} besok agar target sedekah "
                f"di akhir Ramadhan tetap tercapai. Coba menu sederhana yang tetap bergizi!"
            )
        elif pengeluaran_harian > batas_harian_ideal:
            # Sedikit di atas ideal
            advice_parts.append(
                f"📝 Pengeluaran hari ini ({format_rupiah(pengeluaran_harian)}) sedikit di atas ideal. "
                f"Masih aman, tapi perhatikan agar tidak terus meningkat."
            )
        else:
            # Pengeluaran baik
            hemat = batas_harian_ideal - pengeluaran_harian
            advice_parts.append(
                f"✅ Alhamdulillah! Pengeluaran hari ini ({format_rupiah(pengeluaran_harian)}) "
                f"di bawah batas ideal. Anda berhemat {format_rupiah(hemat)} yang bisa ditambahkan ke sedekah!"
            )

    # Analisis target sedekah
    if target_sedekah is not None:
        sedekah_harian_target = target_sedekah / sisa_hari if sisa_hari > 0 else 0

        advice_parts.append(f"\n\n🎯 **Target Sedekah:** {format_rupiah(target_sedekah)}")
        advice_parts.append(f"\n📅 Sisa {sisa_hari} hari → sedekah minimal {format_rupiah(sedekah_harian_target)}/hari.")

        if sedekah_harian_target > sedekah_harian_ideal * 1.5:
            advice_parts.append(
                f"\n\n⚡ Target sedekah Anda ambisius! Pertimbangkan untuk menyesuaikan "
                f"atau cari penghasilan tambahan seperti menjual barang preloved."
            )
    else:
        advice_parts.append(
            f"\n\n💝 **Rekomendasi Sedekah Harian:** {format_rupiah(sedekah_harian_ideal)}\n"
            f"Dengan nominal ini, total sedekah Ramadhan Anda akan mencapai {format_rupiah(sedekah_harian_ideal * 30)}."
        )

    # Tips penutup
    advice_parts.append(
        "\n\n🌙 *\"Sedekah tidak akan mengurangi harta.\"* - HR. Muslim"
    )

    return "".join(advice_parts)


def get_daily_sedekah_plan(budget: float, hari_mulai: int = 1) -> list[dict]:
    """
    Generate rencana sedekah harian selama Ramadhan.
    Variasi nominal agar tidak monoton.
    """
    total_alokasi = budget * PROPORSI_IDEAL["zakat_sedekah"]
    rata_rata = total_alokasi / 30

    plan = []
    sisa = total_alokasi

    for hari in range(1, 31):
        if hari < hari_mulai:
            plan.append({
                "hari": hari,
                "nominal": 0,
                "nominal_formatted": "-",
                "status": "passed"
            })
        else:
            sisa_hari = 30 - hari + 1
            nominal_hari = sisa / sisa_hari

            # Variasi: 10 hari terakhir lebih banyak
            if hari > 20:
                nominal_hari *= 1.2

            sisa -= nominal_hari

            plan.append({
                "hari": hari,
                "nominal": round(nominal_hari, -3),  # Bulatkan ke ribuan
                "nominal_formatted": format_rupiah(round(nominal_hari, -3)),
                "status": "upcoming" if hari > hari_mulai else ("today" if hari == hari_mulai else "completed")
            })

    return plan
