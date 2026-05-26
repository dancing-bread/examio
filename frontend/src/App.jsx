import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateBooking from './pages/CreateBooking';
import Admin from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      {/* Внешний фон. На телефоне он скрыт под приложением, а на ПК — мягкий градиент */}
      <div className="flex justify-center min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-emerald-50 sm:py-8 sm:px-6">

        {/* Оболочка «смартфона» */}
        <div className="w-full max-w-[390px] min-h-[100dvh] sm:min-h-[844px] bg-[#121018] relative flex flex-col sm:rounded-[34px] sm:shadow-[0_24px_80px_rgba(15,23,42,0.45)] overflow-hidden border border-slate-900/60">

          {/* Верхняя панель с названием */}
          <header className="pt-5 pb-3 px-4 sticky top-0 z-40 bg-[#121018]/90 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">banquetam.net</span>
              <span className="text-[19px] font-semibold text-amber-100">Онлайн‑банкет</span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-rose-400 to-emerald-400 flex items-center justify-center shadow-[0_0_32px_rgba(251,191,36,0.45)]">
              <span className="text-xl">✦</span>
            </div>
          </header>

          <main className="flex-1 flex flex-col overflow-y-auto hide-scrollbar relative">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-booking" element={<CreateBooking />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
