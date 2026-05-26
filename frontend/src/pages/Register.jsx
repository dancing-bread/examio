import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import $host from '../api/axios';

export default function Register() {
    const [formData, setFormData] = useState({
        login: '', password: '', full_name: '', phone: '', email: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const { data } = await $host.post('/auth/register', formData);
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            navigate('/dashboard'); // После успешной регистрации сразу в ЛК
        } catch (err) {
            setError(err.response?.data?.message || 'Ошибка регистрации');
        }
    };

    return (
        <div className="flex-1 flex flex-col justify-between p-6 bg-[#121018]">
            <div className="mt-3 mb-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-rose-300/80 mb-1">
                    новый пользователь
                </p>
                <h2 className="text-[24px] font-semibold text-amber-50 leading-tight">
                    Создайте профиль{" "}
                    <span className="text-emerald-300">гостя</span>
                </h2>
                <p className="text-[12px] text-slate-400 mt-2">
                    Данные будут использоваться для связи по вашим банкетам.
                </p>
            </div>

            <form onSubmit={handleRegister} className="flex flex-col gap-3 bg-[#171622] p-5 rounded-3xl border border-slate-800/80 shadow-[0_18px_55px_rgba(15,23,42,0.9)]">
                {error && (
                    <div className="text-[12px] text-red-300 text-center bg-red-500/10 p-2 rounded-xl border border-red-500/40">
                        {error}
                    </div>
                )}
                
                <div className="space-y-1.5">
                    <label className="text-[12px] font-medium text-slate-200">Логин</label>
                    <input name="login" type="text" placeholder="От 6 символов, латиница и цифры" 
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-3 py-2.5 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={formData.login} onChange={handleChange} required />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[12px] font-medium text-slate-200">Пароль</label>
                    <input name="password" type="password" placeholder="Минимум 8 символов" 
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-3 py-2.5 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={formData.password} onChange={handleChange} required />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[12px] font-medium text-slate-200">ФИО</label>
                    <input name="full_name" type="text" placeholder="Как в документе" 
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-3 py-2.5 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={formData.full_name} onChange={handleChange} required />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[12px] font-medium text-slate-200">Телефон</label>
                    <input name="phone" type="tel" placeholder="+7 (...)" 
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-3 py-2.5 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={formData.phone} onChange={handleChange} required />
                </div>
                <div className="space-y-1.5">
                    <label className="text-[12px] font-medium text-slate-200">E-mail</label>
                    <input name="email" type="email" placeholder="Для уведомлений о статусе" 
                        className="w-full bg-[#0f172a] border border-slate-700/70 px-3 py-2.5 rounded-2xl text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
                        value={formData.email} onChange={handleChange} required />
                </div>
                
                <button type="submit" className="bg-gradient-to-r from-amber-400 via-rose-400 to-emerald-400 text-slate-950 p-3 rounded-2xl mt-3 font-semibold hover:brightness-110 active:scale-95 transition-all">
                    Зарегистрироваться
                </button>
            </form>

            <div className="text-center mt-4">
                <Link to="/login" className="text-emerald-300 text-sm hover:underline">
                    Уже есть аккаунт? Войти
                </Link>
            </div>
        </div>
    );
}
