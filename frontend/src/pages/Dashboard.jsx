import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import $host from '../api/axios';
import Slider from '../components/Slider';

export default function Dashboard() {
    const [bookings, setBookings] = useState([]);
    const [reviewText, setReviewText] = useState({}); // Храним текст отзыва для каждой заявки по её id
    const navigate = useNavigate();

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const { data } = await $host.get('/booking/mine');
            setBookings(data);
        } catch (e) {
            console.error('Ошибка загрузки заявок');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const submitReview = async (bookingId) => {
        try {
            if (!reviewText[bookingId]) return;
            await $host.post('/review', { bookingId, text: reviewText[bookingId] });
            alert("Отзыв успешно отправлен!");
            setReviewText({ ...reviewText, [bookingId]: '' });
        } catch (e) {
            alert(e.response?.data?.message || "Ошибка отправки отзыва");
        }
    };

    // Функция для цвета статуса (Современные бейджи)
    const getStatusStyle = (status) => {
        if (status === 'Банкет назначен') return 'bg-orange-100 text-orange-700 border-orange-200';
        if (status === 'Банкет завершен') return 'bg-emerald-100 text-emerald-700 border-emerald-200';
        return 'bg-slate-100 text-slate-600 border-slate-200'; 
    };

    return (
        <div className="p-5 flex flex-col h-full pb-8 bg-[#121018]">
            {/* Верхний блок с приветствием и кнопкой выхода */}
            <div className="flex items-start justify-between mb-5">
                <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-300/80">
                        личный кабинет
                    </p>
                    <h2 className="text-[24px] font-semibold text-amber-50 leading-tight">
                        Ваши банкеты{" "}
                        <span className="text-emerald-300">под контролем</span>
                    </h2>
                    <p className="text-[12px] text-slate-400">
                        Следите за статусами заявок и оставляйте отзывы.
                    </p>
                </div>
                <button 
                    onClick={handleLogout} 
                    className="ml-3 rounded-2xl bg-[#1f2937] text-rose-200 px-3 py-2 text-[11px] font-medium uppercase tracking-wide border border-rose-500/40 hover:bg-rose-500/15 active:scale-95 transition-all"
                >
                    Выйти
                </button>
            </div>

            {/* Слайдер помещаем в собственную секцию */}
            <div className="mb-4 rounded-3xl border border-slate-800/80 bg-gradient-to-br from-[#111827] via-[#020617] to-[#0f172a] p-3 shadow-[0_18px_55px_rgba(15,23,42,0.85)]">
                <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-[11px] font-medium text-slate-300 uppercase tracking-[0.18em]">
                        атмосфера зала
                    </span>
                    <span className="text-[11px] text-slate-500">слайд‑шоу</span>
                </div>
                <Slider />
            </div>

            {/* Заголовок списка заявок и кнопка «Новая» */}
            <div className="flex justify-between items-center mb-3 mt-1">
                <div>
                    <h3 className="font-semibold text-[16px] text-amber-50">Мои бронирования</h3>
                    <p className="text-[11px] text-slate-500">История заявок и отзывы</p>
                </div>
                <Link 
                    to="/create-booking" 
                    className="bg-gradient-to-r from-emerald-400 to-amber-300 text-slate-950 text-xs font-semibold px-4 py-2 rounded-2xl shadow-[0_10px_30px_rgba(16,185,129,0.6)] active:scale-95 transition-transform"
                >
                    + Новая
                </Link>
            </div>

            {bookings.length === 0 ? (
                <div className="text-center text-slate-400 mt-6 bg-[#171622] py-8 rounded-2xl border border-dashed border-slate-700 text-sm">
                    У вас пока нет заявок
                </div>
            ) : (
                <div className="flex flex-col gap-3 mt-1">
                    {bookings.map(booking => (
                        <div 
                            key={booking.id} 
                            className="bg-[#171622] p-4 rounded-2xl shadow-[0_14px_40px_rgba(15,23,42,0.9)] border border-slate-800/80"
                        >
                            <div className="flex justify-between items-center mb-3">
                                <span className="font-semibold text-amber-50">{booking.room_type}</span>
                                <span className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border font-bold ${getStatusStyle(booking.status)}`}>
                                    {booking.status}
                                </span>
                            </div>
                            
                            <div className="flex flex-col gap-1.5 mb-3">
                                <div className="text-[13px] flex justify-between border-b border-slate-700/60 pb-1.5">
                                    <span className="text-slate-400">Дата:</span>
                                    <span className="font-medium text-slate-100">{booking.event_date}</span>
                                </div>
                                <div className="text-[13px] flex justify-between">
                                    <span className="text-slate-400">Оплата:</span>
                                    <span className="font-medium text-slate-100">{booking.payment_method}</span>
                                </div>
                            </div>
                            
						{booking.reviews && booking.reviews.length > 0 ? (
						<div className="mt-3 bg-emerald-500/10 text-emerald-200 p-3 rounded-xl text-sm border border-emerald-400/40 italic">
							<span className="font-semibold not-italic">Ваш отзыв: </span> 
							"{booking.reviews[0].text}"
						</div>
						) : (
							booking.status !== 'Новая' && (
								<div className="mt-3 bg-[#0f172a] p-3 rounded-xl border border-slate-700/80">
									<p className="text-[11px] font-medium text-slate-400 mb-2">Оставить отзыв:</p>
									<div className="flex gap-2">
										<input 
											type="text" placeholder="Всё супер!..."
											className="flex-1 bg-transparent border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
											value={reviewText[booking.id] || ''}
											onChange={(e) => setReviewText({...reviewText, [booking.id]: e.target.value})}
										/>
										<button 
											onClick={() => {
												submitReview(booking.id);
												setTimeout(fetchBookings, 300); // Обновляем список заявок после отправки
											}}
											className="bg-gradient-to-r from-emerald-400 to-amber-300 text-slate-950 text-xs font-semibold px-4 py-1.5 rounded-lg active:scale-95 transition-transform"
										>
											Отправить
										</button>
									</div>
								</div>
							)
						)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
