import { NavLink } from 'react-router-dom';
import { Calculator, LayoutDashboard, BotMessageSquare, Moon, CreditCard } from 'lucide-react';

const navItems = [
  {
    to: '/',
    label: 'Kalkulator Zakat',
    icon: Calculator,
  },
  {
    to: '/dashboard',
    label: 'Dashboard Ramadhan',
    icon: LayoutDashboard,
  },
  {
    to: '/pembayaran',
    label: 'Pembayaran',
    icon: CreditCard,
  },
  {
    to: '/advisor',
    label: 'AI Advisor',
    icon: BotMessageSquare,
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white flex flex-col pattern-overlay z-50">
      {/* ── Brand ── */}
      <div className="px-6 py-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center shadow-lg">
            <Moon className="w-5 h-5 text-emerald-900" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">SmartZakat</h1>
            <p className="text-[11px] text-emerald-300/80 font-medium">Asisten Cerdas Zakat & Sedekah</p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-emerald-400/60 font-semibold px-4 mb-3">
          Menu Utama
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : 'text-emerald-200/70'}`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div className="px-6 py-5 border-t border-white/10">
        <div className="bg-emerald-700/30 rounded-xl p-4">
          <p className="text-xs font-semibold text-amber-300 mb-1">Ramadhan 1447 H</p>
          <p className="text-[11px] text-emerald-300/70 leading-relaxed">
            Sempurnakan ibadah Ramadhan dengan zakat dan sedekah yang terkelola baik.
          </p>
        </div>
      </div>
    </aside>
  );
}
