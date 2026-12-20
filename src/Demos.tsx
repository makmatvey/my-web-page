import { useState, useEffect } from 'react'
import type { Language } from './usePreferences'
import { apiEnabled } from './events'
import './demos.css'
type Props = { lang: Language }
export default function Demos({ lang, index }: Props & { index: number }) {
  const Component = [School, Flights, Bookings][index]
  return (
    <div className="demo">
      <Component lang={lang} />
    </div>
  )
}
function School({ lang }: Props) {
  const ru = lang === 'ru'
  const [teacher, setTeacher] = useState(true)
  const [grade, setGrade] = useState(9)
  const [saved, setSaved] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  return (
    <>
      <p>
        {ru
          ? 'Мини-демо на тестовых данных. Поставьте оценку и перейдите в кабинет ученика.'
          : 'Mini demo with sample data. Save a grade and switch to the student view.'}
      </p>
      <div className="tabs">
        <button aria-pressed={teacher} onClick={() => setTeacher(true)}>
          {ru ? 'Учитель' : 'Teacher'}
        </button>
        <button aria-pressed={!teacher} onClick={() => setTeacher(false)}>
          {ru ? 'Ученик' : 'Student'}
        </button>
      </div>
      <div className="sheet">
        <p className="kind">
          {ru ? 'Алгебра · 09:25 · 7Б' : 'Algebra · 09:25 · 7B'}
        </p>
        <h3>{ru ? 'Линейные уравнения' : 'Linear equations'}</h3>
        {teacher ? (
          <>
            <label>
              {ru ? 'Оценка за работу · Ученик №1' : 'Grade · Student #1'}
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
            <button className="primary" onClick={() => setSaved(grade)}>
              {ru ? 'Сохранить оценку' : 'Save grade'}
            </button>
            <p role="status">
              {saved !== null &&
                (ru ? 'В журнале — ' : 'Recorded grade — ') + saved}
            </p>
          </>
        ) : (
          <>
            <p>
              {ru ? 'Моя оценка' : 'My grade'} <strong>{saved ?? '—'}</strong>
            </p>
            <p>
              {ru
                ? 'Домашнее задание — решить уравнение 3x + 2 = 20.'
                : 'Homework — solve 3x + 2 = 20.'}
            </p>
            <label className="task">
              <input
                type="checkbox"
                checked={done}
                onChange={(e) => setDone(e.target.checked)}
              />
              {ru ? 'Задание выполнено' : 'Homework complete'}
            </label>
          </>
        )}
      </div>
    </>
  )
}

function Flights({ lang }: Props) {
  const ru = lang === 'ru'
  const [out, setOut] = useState(false)
  const [data, setData] = useState<string[][][] | null>(null)
  const [error, setError] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    fetch(import.meta.env.BASE_URL + 'flights.json', {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw Error()
        return response.json()
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setError(true)
      })
    return () => controller.abort()
  }, [attempt])
  return (
    <>
      <p>
        {ru
          ? 'Учебное табло. Расписание демонстрационное.'
          : 'Sample flight board with fictional times.'}
      </p>
      <div className="tabs">
        {(ru ? ['Прилёты', 'Вылеты'] : ['Arrivals', 'Departures']).map(
          (label, i) => (
            <button
              key={label}
              aria-pressed={out === Boolean(i)}
              onClick={() => setOut(Boolean(i))}
            >
              {label}
            </button>
          ),
        )}
      </div>
      {error ? (
        <button
          onClick={() => {
            setError(false)
            retry((a) => a + 1)
          }}
        >
          {ru ? 'Не удалось загрузить. Повторить' : 'Load failed. Try again'}
        </button>
      ) : !data ? (
        <p role="status">{ru ? 'Загрузка…' : 'Loading…'}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>
                {ru ? (out ? 'Направление' : 'Откуда') : out ? 'To' : 'From'}
              </th>
              <th>
                {ru
                  ? out
                    ? 'Время вылета'
                    : 'Время прибытия'
                  : out
                    ? 'Departure time'
                    : 'Arrival time'}
              </th>
              <th>{ru ? 'Статус' : 'Status'}</th>
            </tr>
          </thead>
          <tbody>
            {data[Number(out)].map(
              ([city, en, time, status, translated], i) => (
                <tr key={i}>
                  <td>{ru ? city : en}</td>
                  <td>{time}</td>
                  <td
                    className={
                      ['Delayed', 'Cancelled'].includes(translated)
                        ? 'alert'
                        : ''
                    }
                  >
                    {ru ? status : translated}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      )}
    </>
  )
}

type Booking = { barber: number; service: number; date: string; time: string }
function dateKey(day: number) {
  const d = new Date()
  d.setDate(d.getDate() + day)
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}
const times = ['10:00', '11:00', '13:00', '15:00', '17:00']
function Bookings({ lang }: Props) {
  const ru = lang === 'ru'
  const services = ru
    ? ['Стрижка', 'Борода', 'Стрижка и борода']
    : ['Haircut', 'Beard trim', 'Haircut and beard']
  const barbers = ru ? ['Алексей', 'Никита'] : ['Alex', 'Nick']
  const [service, setService] = useState(0)
  const [barber, setBarber] = useState(0)
  const dates = [1, 2, 3].map(dateKey)
  const [date, setDate] = useState(dates[0])
  const [time, setTime] = useState('')
  const [items, setItems] = useState<Booking[]>([])
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(apiEnabled)
  const [admin, setAdmin] = useState(false)
  const [session] = useState(() => (apiEnabled ? crypto.randomUUID() : null))
  const free = times.filter(
    (t) =>
      !items.some(
        (b) => b.barber === barber && b.date === date && b.time === t,
      ),
  )
  const selected = free.includes(time) ? time : free[0]
  const url = './api/bookings/' + session
  useEffect(() => {
    if (!apiEnabled) return
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error()
        return r.json()
      })
      .then(setItems)
      .catch(() => {
        if (!controller.signal.aborted)
          setNotice(ru ? 'Сервер недоступен' : 'Server unavailable')
      })
      .finally(() => {
        if (!controller.signal.aborted) setBusy(false)
      })
    return () => controller.abort()
  }, [ru, url])
  async function update(item: Booking, cancel = false) {
    setBusy(true)
    try {
      if (apiEnabled) {
        const res = await fetch(url, {
          method: cancel ? 'DELETE' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item),
        })
        if (!res.ok && res.status !== 409) throw Error()
        setItems(await res.json())
        if (res.status === 409) {
          setNotice(
            ru
              ? 'Время занято. Выберите другое.'
              : 'Slot taken. Choose another.',
          )
          return
        }
      } else
        setItems((old) =>
          cancel ? old.filter((b) => b !== item) : [...old, item],
        )
      setNotice(
        cancel
          ? ru
            ? 'Запись отменена'
            : 'Booking cancelled'
          : (ru ? 'Запись добавлена · ' : 'Booking added · ') +
              barbers[barber] +
              ' · ' +
              date +
              ' · ' +
              item.time,
      )
      setTime('')
    } catch {
      setNotice(
        ru
          ? 'Ошибка сохранения. Повторите попытку.'
          : 'Could not save. Try again.',
      )
    } finally {
      setBusy(false)
    }
  }
  const format = (d: string) =>
    new Date(d + 'T12:00:00').toLocaleDateString(lang, {
      day: 'numeric',
      month: 'short',
    })
  return (
    <>
      <p>
        {ru
          ? 'Пробная запись без личных данных. Закрытие демо завершит сеанс.'
          : 'Try a booking without personal data. Closing the demo ends the session.'}
      </p>
      <div className="tabs">
        <button aria-pressed={!admin} onClick={() => setAdmin(false)}>
          {ru ? 'Запись' : 'Book'}
        </button>
        <button aria-pressed={admin} onClick={() => setAdmin(true)}>
          {ru ? 'Администратор' : 'Staff'} ({items.length})
        </button>
      </div>
      {admin ? (
        <div>
          {!items.length && <p>{ru ? 'Нет записей' : 'No bookings'}</p>}
          {items.map((item) => (
            <div
              className="reservation"
              key={item.barber + item.date + item.time}
            >
              <div>
                <strong>
                  {format(item.date)} · {item.time} · {barbers[item.barber]}
                </strong>
                <p>{services[item.service]}</p>
              </div>
              <button onClick={() => update(item, true)} disabled={busy}>
                {ru ? 'Отменить' : 'Cancel'}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (selected && !busy)
              void update({ service, barber, date, time: selected })
          }}
        >
          <div className="choices">
            <label>
              {ru ? 'Услуга' : 'Service'}
              <select
                value={service}
                onChange={(e) => setService(+e.target.value)}
              >
                {services.map((s, i) => (
                  <option value={i} key={i}>
                    {s} · {[40, 25, 55][i]} BYN
                  </option>
                ))}
              </select>
            </label>
            <label>
              {ru ? 'Мастер' : 'Barber'}
              <select
                value={barber}
                onChange={(e) => setBarber(+e.target.value)}
              >
                {barbers.map((b, i) => (
                  <option key={i} value={i}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {ru ? 'Дата' : 'Date'}
              <select value={date} onChange={(e) => setDate(e.target.value)}>
                {dates.map((d) => (
                  <option key={d} value={d}>
                    {format(d)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {ru ? 'Время' : 'Time'}
              <select
                disabled={!free.length}
                value={selected ?? ''}
                onChange={(e) => setTime(e.target.value)}
              >
                {free.length ? (
                  free.map((t) => <option key={t}>{t}</option>)
                ) : (
                  <option value="">{ru ? 'Нет мест' : 'Full'}</option>
                )}
              </select>
            </label>
          </div>
          <button className="primary" disabled={!selected || busy}>
            {ru ? 'Подтвердить запись' : 'Confirm booking'}
          </button>
        </form>
      )}
      <p role="status">{notice}</p>
    </>
  )
}
