'use client';
import { useState } from 'react';

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function BookingCalendar() {
  const [month, setMonth] = useState(() => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), 1); });
  const [selected, setSelected] = useState<Date | null>(null);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const isCurrentMonth = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();
  function moveMonth(amount: number) { setMonth(new Date(month.getFullYear(), month.getMonth() + amount, 1)); setSelected(null); }
  return <div className="calendar">
    <div className="calendar-heading"><h3 aria-live="polite">{month.toLocaleDateString('bg-BG', { month: 'long', year: 'numeric' })}</h3><div className="calendar-arrows"><button type="button" aria-label="Предишен месец" disabled={isCurrentMonth} onClick={() => moveMonth(-1)}>‹</button><button type="button" aria-label="Следващ месец" onClick={() => moveMonth(1)}>›</button></div></div>
    <div className="weekdays" aria-hidden="true">{['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map(day => <span key={day}>{day}</span>)}</div>
    <div className="calendar-days" aria-label="Избор на дата">{Array.from({ length: offset }, (_, i) => <span key={`empty-${i}`}/>)}{Array.from({ length: days }, (_, i) => {
      const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
      const isSelected = selected !== null && dateKey(selected) === dateKey(date);
      return <button type="button" className={isSelected ? 'selected' : ''} disabled={date < today} aria-pressed={isSelected} aria-label={date.toLocaleDateString('bg-BG', { day: 'numeric', month: 'long', year: 'numeric' })} key={i} onClick={() => setSelected(date)}>{i + 1}</button>;
    })}</div>
    <div className="availability" role="status">{selected ? <><b>{selected.toLocaleDateString('bg-BG', { weekday: 'long', day: 'numeric', month: 'long' })}</b><p>Онлайн записването предстои. За свободен час се обади на <a href="tel:+359885888018">0885 888 018</a>.</p></> : 'Избери дата от календара.'}</div>
  </div>;
}
