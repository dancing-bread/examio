import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import $host from '../api/axios';

export default function Admin() {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    
    // Состояния для фильтров и сортировки
    const [filterStatus, setFilterStatus] = useState('Все');
    const [sortOrder, setSortOrder] = useState('newest'); // newest / oldest
    
    // Состояния для пагинации (постраничной навигации)
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4; // по 4 заявки на страницу

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const { data } = await $host.get('/booking/all');
            setBookings(data);
        } catch (e) {
            alert('Ошибка загрузки заявок');
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            await $host.put(`/booking/${id}/status`, { status: newStatus });
            // Всплывающее окно (alert)
            alert(`Статус заявки №${id} изменен на "${newStatus}"`);
            fetchBookings(); // Перезагружаем список
        } catch (e) {
            alert('Ошибка изменения статуса');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const getStatusColor = (status) => {
        if (status === 'Банкет назначен') return 'text-orange-600 bg-orange-100';
        if (status === 'Банкет завершен') return 'text-green-600 bg-green-100';
        return 'text-gray-600 bg-gray-200';
    };

    // --- ЛОГИКА ФИЛЬТРАЦИИ И СОРТИРОВКИ ---
    let filteredBookings = bookings;
    
    if (filterStatus !== 'Все') {
        filteredBookings = bookings.filter(b => b.status === filterStatus);
    }

    filteredBookings.sort((a, b) => {
        if (sortOrder === 'newest') return b.id - a.id; // новые сверху
        return a.id - b.id; // старые сверху
    });

    // --- ЛОГИКА ПАГИНАЦИИ ---
    const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="p-4 flex flex-col h-full bg-[#121018]">
            {/* Шапка */}
            <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-3">
                <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-rose-300/80">
                        администрирование
                    </p>
                    <h2 className="text-[22px] font-semibold text-amber-50 leading-tight">
                        Панель администратора
                    </h2>
                </div>
                <button 
                    onClick={handleLogout} 
                    className="text-[11px] text-rose-200 bg-[#1f2937] px-3 py-2 rounded-2xl border border-rose-500/40 hover:bg-rose-500/15 uppercase tracking-wide font-medium active:scale-95 transition-all"
                >
                    Выйти
                </button>
            </div>

            {/* Инструменты управления (Требование Модуль 2) */}
            <div className="bg-[#171622] p-3.5 rounded-2xl shadow-[0_14px_40px_rgba(15,23,42,0.9)] mb-4 text-[12px] flex flex-col gap-2 border border-slate-800/80">
                <div className="flex justify-between items-center gap-3">
                    <span className="font-semibold text-slate-200">Фильтр по статусу</span>
                    <select 
                        className="border border-slate-700 bg-[#020617] text-slate-100 px-2 py-1 rounded-xl text-[12px]"
                        value={filterStatus} 
                        onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                    >
                        <option value="Все">Все</option>
                        <option value="Новая">Новая</option>
                        <option value="Банкет назначен">Банкет назначен</option>
                        <option value="Банкет завершен">Банкет завершен</option>
                    </select>
                </div>
                <div className="flex justify-between items-center gap-3">
                    <span className="font-semibold text-slate-200">Сортировка по дате создания</span>
                    <select 
                        className="border border-slate-700 bg-[#020617] text-slate-100 px-2 py-1 rounded-xl text-[12px]"
                        value={sortOrder} 
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="newest">Сначала новые</option>
                        <option value="oldest">Сначала старые</option>
                    </select>
                </div>
            </div>

            {/* Список заявок */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-3">
                {currentItems.length === 0 ? (
                    <div className="text-center text-slate-400 mt-10 text-sm bg-[#171622] py-6 rounded-2xl border border-dashed border-slate-700">
                        Заявок не найдено
                    </div>
                ) : (
                    currentItems.map(booking => (
                        <div 
                            key={booking.id} 
                            className="bg-[#171622] p-3.5 rounded-2xl shadow-[0_14px_40px_rgba(15,23,42,0.9)] border border-slate-800/80"
                        >
                            <div className="flex justify-between items-start mb-1.5">
                                <span className="font-semibold text-[13px] text-amber-50">Заявка №{booking.id}</span>
                                <span className={`text-xs px-2 py-1 rounded font-semibold ${getStatusColor(booking.status)}`}>
                                    {booking.status}
                                </span>
                            </div>
                            
                            <div className="text-[11px] text-slate-300 mb-1">
                                <span className="font-semibold">Клиент:</span> {booking.user?.full_name} ({booking.user?.phone})
                            </div>
                            <div className="text-[11px] text-slate-300 mb-1">
                                <span className="font-semibold">Помещение:</span> {booking.room_type}
                            </div>
                            <div className="text-[11px] text-slate-300 mb-3">
                                <span className="font-semibold">Дата банкета:</span> {booking.event_date}
                            </div>

							{booking.reviews && booking.reviews.length > 0 && (
								<div className="mt-2 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/40 text-[11px] text-emerald-100 italic">
									<span className="font-bold not-italic">Отзыв клиента:</span> "{booking.reviews[0].text}"
								</div>
							)}
                            
                            {/* Инструменты изменения статуса */}
                            <div className="flex gap-2 border-t border-slate-800 pt-2 mt-2">
                                {booking.status === 'Новая' && (
                                    <button 
                                        onClick={() => updateStatus(booking.id, 'Банкет назначен')} 
                                        className="flex-1 bg-amber-400 text-slate-950 text-[11px] py-1.5 rounded-xl hover:brightness-110 active:scale-95 transition-all"
                                    >
                                        Назначить банкет
                                    </button>
                                )}
                                {booking.status === 'Банкет назначен' && (
                                    <button 
                                        onClick={() => updateStatus(booking.id, 'Банкет завершен')} 
                                        className="flex-1 bg-emerald-400 text-slate-950 text-[11px] py-1.5 rounded-xl hover:brightness-110 active:scale-95 transition-all"
                                    >
                                        Завершить банкет
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Постраничная навигация (Пагинация) */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center mt-4 pt-2 border-t border-slate-800">
                    <button 
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className="px-3 py-1 bg-[#1f2937] text-[12px] rounded-xl text-slate-100 disabled:opacity-40"
                    >
                        Назад
                    </button>
                    <span className="text-[12px] font-semibold text-slate-300">
                        Стр. {currentPage} из {totalPages}
                    </span>
                    <button 
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                        className="px-3 py-1 bg-[#1f2937] text-[12px] rounded-xl text-slate-100 disabled:opacity-40"
                    >
                        Вперед
                    </button>
                </div>
            )}
        </div>
    );
}
