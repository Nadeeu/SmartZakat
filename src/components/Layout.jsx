import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-800">
      <Sidebar />

      {/* Main content area — shifted right by sidebar width */}
      <main className="ml-72 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-700 px-8 py-4 flex items-center justify-between shadow-lg">
          <div>
            <p className="text-sm text-emerald-400 font-medium">Assalamu'alaikum,</p>
            <h2 className="text-lg font-bold text-white">Selamat Datang di SmartZakat</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-emerald-900/50 text-emerald-300 font-semibold px-3 py-1.5 rounded-full border border-emerald-700">
              Ramadhan 1447 H
            </span>
          </div>
        </header>

        {/* Page content */}
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
