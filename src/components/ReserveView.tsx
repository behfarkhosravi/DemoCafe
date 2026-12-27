import React, { useState } from 'react';
import { CalendarCheck, Check, Plug, Users } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { SEAT_ZONES } from '../data/cafeData';
import { OwnerHintButton } from './OwnerHint';

const TIME_SLOTS = ['08:30', '10:30', '13:00', '16:30', '18:30', '20:30'];

export const ReserveView: React.FC = () => {
  const { reservations, addReservation, lang } = useCafe();

  const todayIso = new Date().toISOString().split('T')[0];
  const [selectedZoneId, setSelectedZoneId] = useState(SEAT_ZONES[0].id);
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState('16:30');
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState('');

  const selectedZone = SEAT_ZONES.find((z) => z.id === selectedZoneId) || SEAT_ZONES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReservation({
      zoneId: selectedZone.id,
      zoneName: selectedZone.name[lang],
      date,
      time,
      guests,
      note: note.trim(),
    });
    setNote('');
  };

  return (
    <div className="animate-view-enter space-y-8 pb-8">
      <div className="border-b border-[var(--border-hairline)] pb-5">
        <div className="flex items-center gap-2">
          <p className="font-mono text-xs text-[var(--accent)]">
            {lang === 'fa' ? 'نقشه بصری سالن · +۱۵ $CRUMB' : 'Visual Floor Plan · +15 $CRUMB'}
          </p>
          <OwnerHintButton hintId="reservations" />
        </div>
        <h1 className="font-serif mt-1 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
          {lang === 'fa' ? 'رزرو گوشهٔ دلخواه شما' : 'Reserve Your Corner'}
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-muted)]">
          {lang === 'fa'
            ? 'فضای نشستن را بر اساس نور، حیاط زیتون یا نزدیکی به تنور انتخاب کنید.'
            : 'Choose your preferred seating atmosphere—sunlit window, courtyard patio, or hearth counter.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 lg:col-span-7"
        >
          <div>
            <label className="text-xs font-semibold text-[var(--ink)]">
              {lang === 'fa' ? '۱. انتخاب فضای میز' : '1. Select Seating Zone'}
            </label>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SEAT_ZONES.map((zone) => {
                const selected = zone.id === selectedZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`flex min-h-[100px] flex-col justify-between rounded-xl border p-4 text-start transition-colors ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--canvas)] hover:border-[var(--ink-muted)]'
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--ink)]">
                        {zone.name[lang]}
                      </span>
                      {selected && (
                        <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{zone.vibe[lang]}</p>
                    <div className="font-mono mt-2 flex items-center gap-2 text-[11px] text-[var(--ink-muted)]">
                      <span>{zone.seats[lang]}</span>
                      {zone.powerOutlets && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                            <Plug className="h-3 w-3" aria-hidden="true" />
                            {lang === 'fa' ? 'پریز برق' : 'Power'}
                          </span>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="res-date" className="block text-xs font-semibold text-[var(--ink)]">
                {lang === 'fa' ? '۲. تاریخ' : '2. Date'}
              </label>
              <input
                id="res-date"
                type="date"
                value={date}
                min={todayIso}
                onChange={(e) => setDate(e.target.value)}
                className="font-mono mt-2 min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)]"
              />
            </div>

            <div>
              <label htmlFor="res-guests" className="block text-xs font-semibold text-[var(--ink)]">
                {lang === 'fa' ? '۳. تعداد نفرات' : '3. Party Size'}
              </label>
              <div className="mt-2 flex items-center gap-2">
                <Users className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)]"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {lang === 'fa' ? 'نفر' : n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[var(--ink)]">
              {lang === 'fa' ? '۴. ساعت حضور' : '4. Arrival Time'}
            </span>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`font-mono min-h-[42px] rounded-lg border px-2 py-2 text-xs font-semibold tabular-nums transition-colors ${
                    time === slot
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]'
                      : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--accent)]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="res-note" className="block text-xs font-semibold text-[var(--ink)]">
              {lang === 'fa'
                ? 'توضیحات (نگهداری نان داغ، میز کنار پریز...)'
                : 'Notes (Warm loaf hold, laptop power, occasion)'}
            </label>
            <input
              id="res-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={
                lang === 'fa'
                  ? 'مثلاً: ۱ عدد نان خمیرترش کنار بگذارید'
                  : 'e.g., Hold 1 Country Levain boule'
              }
              className="mt-2 min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'fa'
                ? `تایید رزرو ${selectedZone.name.fa} (+۱۵ $CRUMB)`
                : `Confirm ${selectedZone.name.en} (+15 $CRUMB)`}
            </span>
          </button>
        </form>

        <aside className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 lg:col-span-5">
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
            {lang === 'fa' ? 'رزروهای ثبت‌شده شما' : 'Your Reservations'}
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            {lang === 'fa'
              ? 'ذخیره‌شده روی دستگاه شما؛ هنگام ورود کد رزرو را نشان دهید.'
              : 'Saved locally on your device. Show your booking ID upon arrival.'}
          </p>

          {reservations.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-[var(--border-hairline)] bg-[var(--canvas)] p-6 text-center">
              <p className="text-sm font-medium text-[var(--ink)]">
                {lang === 'fa' ? 'هنوز میزی رزرو نشده است' : 'No tables booked yet'}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {lang === 'fa'
                  ? 'با رزرو میز، ۱۵ توکن $CRUMB با کیف‌پول TON دریافت کنید.'
                  : 'Confirm a seat to earn +15 $CRUMB via TON Wallet.'}
              </p>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
              {reservations.map((res) => (
                <div key={res.id} className="py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--ink)]">{res.zoneName}</span>
                    <span className="font-mono text-xs text-[var(--accent)]">{res.id}</span>
                  </div>
                  <p className="font-mono mt-1 text-xs tabular-nums text-[var(--ink-muted)]">
                    {res.date} · {res.time} · {res.guests}{' '}
                    {lang === 'fa' ? 'نفر' : res.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                  {res.note && (
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{res.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
