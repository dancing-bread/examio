import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import $host from '../api/axios';

export default function Login() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await $host.post('/auth/login', { login, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            navigate(data.role === 'ADMIN' ? '/admin' : '/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Ошибка авторизации');
        }
    };

    return (
        <div className="flex-1 flex flex-col justify-between px-6 pb-6 pt-4 bg-[#121018]">
            {/* Верхний подзаголовок / приветствие */}
            <div className="mt-4 mb-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-amber-300/80 mb-1">
                    вход в систему
                </p>
                <h2 className="text-[26px] font-semibold text-amber-50 leading-tight">
                    Бронирование банкетов{" "}
                    <span className="text-emerald-300">онлайн</span>
                </h2>
            </div>

            {/* Карточка формы */}
            <div className="bg-[#171622] p-6 rounded-3xl shadow-[0_18px_55px_rgba(15,23,42,0.9)] border border-slate-800/80">
                <p className="text-[13px] text-slate-300 mb-5">
                    Введите ваши данные, чтобы управлять заявками и бронированиями.
                </p>
                
                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    {error && (
                        <div className="text-[12px] text-red-300 text-center bg-red-500/10 p-3 rounded-xl border border-red-500/40">
                            {error}
                        </div>
                    )}
                    
                    <input 
                        type="text" placeholder="Логин" required
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-4 py-3 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={login} onChange={e => setLogin(e.target.value)}
                    />
                    <input 
                        type="password" placeholder="Пароль" required
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-4 py-3 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={password} onChange={e => setPassword(e.target.value)}
                    />
                    
                    <button type="submit" className="w-full bg-gradient-to-r from-amber-400 via-rose-400 to-emerald-400 text-slate-950 font-semibold py-3 rounded-2xl shadow-[0_14px_40px_rgba(251,191,36,0.6)] hover:brightness-110 active:scale-95 transition-all mt-2">
                        Войти
                    </button>
                </form>

                <div className="text-center mt-6">
                    <Link to="/register" className="text-emerald-300 text-sm font-medium hover:text-emerald-200 transition-colors">
                        Создать новый аккаунт
                    </Link>
                </div>
            </div>
        </div>
    );
}
