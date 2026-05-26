import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import $host from '../api/axios';

export default function CreateBooking() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        room_type: 'Зал',
        event_date: '',
        payment_method: 'Наличные'
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Отправляем данные на бэкенд
            await $host.post('/booking', formData);
            // Возвращаем пользователя в личный кабинет после успеха
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Ошибка при создании заявки');
        }
    };

    return (
        <div className="p-4 flex flex-col h-full bg-[#121018]">
            <div className="flex items-center mb-5 border-b border-slate-800 pb-3">
                <button 
                    onClick={() => navigate('/dashboard')} 
                    className="text-xl mr-3 font-bold text-slate-300 hover:text-amber-200"
                >
                    &larr;
                </button>
                <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-300/80">
                        новая заявка
                    </p>
                    <h2 className="text-xl font-semibold text-amber-50 leading-tight">
                        Оформление банкета
                    </h2>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-[#171622] p-4 rounded-3xl border border-slate-800/80 shadow-[0_18px_55px_rgba(15,23,42,0.9)]">
                {error && (
                    <div className="text-red-300 text-[12px] text-center bg-red-500/10 p-2 rounded-xl border border-red-500/40">
                        {error}
                    </div>
                )}
                
                {/* Выпадающий список помещений */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-semibold text-slate-200">Выберите помещение:</label>
                    <select 
                        name="room_type" 
                        value={formData.room_type} 
                        onChange={handleChange}
                        className="border border-slate-700 bg-[#020617] text-slate-100 px-3 py-2.5 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    >
                        <option value="Зал">Зал</option>
                        <option value="Ресторан">Ресторан</option>
                        <option value="Летняя веранда">Летняя веранда</option>
                        <option value="Закрытая веранда">Закрытая веранда</option>
                    </select>
                </div>

                {/* Выбор даты */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-semibold text-slate-200">Дата банкета:</label>
                    <input 
                        type="date" 
                        name="event_date"
                        value={formData.event_date}
                        onChange={handleChange}
                        required
                        className="border border-slate-700 bg-[#020617] text-slate-100 px-3 py-2.5 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                    <span className="text-[11px] text-slate-500">В формате ДД.ММ.ГГГГ</span>
                </div>

                {/* Выпадающий список оплаты */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-semibold text-slate-200">Способ оплаты:</label>
                    <select 
                        name="payment_method" 
                        value={formData.payment_method} 
                        onChange={handleChange}
                        className="border border-slate-700 bg-[#020617] text-slate-100 px-3 py-2.5 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    >
                        <option value="Наличные">Наличные</option>
                        <option value="Банковская карта">Банковская карта</option>
                        <option value="Перевод">Перевод на счет</option>
                    </select>
                </div>

                <button 
                    type="submit" 
                    className="bg-gradient-to-r from-emerald-400 to-amber-300 text-slate-950 p-3 rounded-2xl mt-2 font-semibold hover:brightness-110 active:scale-95 transition-all"
                >
                    Отправить на согласование
                </button>
            </form>
        </div>
    );
}
