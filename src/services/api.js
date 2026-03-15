/**
 * API Service untuk berkomunikasi dengan backend SmartZakat.
 */
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ══════════════════════════════════════════════════════════════════════════════
// CONFIG
// ══════════════════════════════════════════════════════════════════════════════

export async function getConfig() {
  const { data } = await api.get('/api/config');
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// ZAKAT CALCULATION
// ══════════════════════════════════════════════════════════════════════════════

export async function calculateZakat(type, formData) {
  const { data } = await api.post('/api/zakat/calculate', {
    type,
    data: formData,
  });
  return data;
}

export async function calculateZakatFitrah(jumlahJiwa) {
  const { data } = await api.post('/api/zakat/fitrah', {
    jumlah_jiwa: jumlahJiwa,
  });
  return data;
}

export async function calculateZakatPenghasilan(gajiBulanan, penghasilanLain = 0) {
  const { data } = await api.post('/api/zakat/penghasilan', {
    gaji_bulanan: gajiBulanan,
    penghasilan_lain: penghasilanLain,
  });
  return data;
}

export async function calculateZakatMaal(formData) {
  const { data } = await api.post('/api/zakat/maal', formData);
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// AI ADVISOR
// ══════════════════════════════════════════════════════════════════════════════

export async function analyzeBudget(budgetData) {
  const { data } = await api.post('/api/advisor/analyze', budgetData);
  return data;
}

export async function getSedekahPlan(budget, hariMulai = 1) {
  const { data } = await api.get('/api/advisor/sedekah-plan', {
    params: { budget, hari_mulai: hariMulai },
  });
  return data;
}

// ══════════════════════════════════════════════════════════════════════════════
// MAYAR PAYMENT
// ══════════════════════════════════════════════════════════════════════════════

export async function createPaymentLink(paymentData) {
  const { data } = await api.post('/api/payment/create-link', paymentData);
  return data;
}

export async function checkPaymentStatus(paymentId) {
  const { data } = await api.get(`/api/payment/status/${paymentId}`);
  return data;
}

export async function getPaymentMethods() {
  const { data } = await api.get('/api/payment/methods');
  return data.methods;
}

export default api;
