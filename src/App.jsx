import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import KalkulatorZakat from './pages/KalkulatorZakat';
import DashboardRamadhan from './pages/DashboardRamadhan';
import Pembayaran from './pages/Pembayaran';
import AIAdvisor from './pages/AIAdvisor';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<KalkulatorZakat />} />
          <Route path="dashboard" element={<DashboardRamadhan />} />
          <Route path="pembayaran" element={<Pembayaran />} />
          <Route path="advisor" element={<AIAdvisor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
