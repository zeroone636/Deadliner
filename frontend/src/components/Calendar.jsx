import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "./calendar.css";
import notifications from "../img/notification_outline_dot.svg";
import search from "../img/search-normal.svg";
import calendaricon from "../img/calendar.svg";
import arrowleft from "../img/arrowleft.svg";
import arrowright from "../img/arrowright.svg";
import plus from "../img/plus.svg";
import { Sidebar } from "./Sidebar";

export default function Calendar({
  onCatalog,
  onCalendar,
  onAdd,
  accountMenu,
  onNotification,
  onSettings,
}) {
  const [month, setMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const { items, loading, error } = useApiList(
    "/api/notifications",
    "notifications",
  );
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;
  const changeMonth = (delta) =>
    setMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + delta, 1),
    );
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const events = items.filter((item) => {
    const date = new Date(item.scheduled_for);
    return (
      date.getFullYear() === year &&
      date.getMonth() === monthIndex &&
      item.title.toLowerCase().includes(q)
    );
  });
  const eventDays = new Set(
    events.map((item) => new Date(item.scheduled_for).getDate()),
  );

  return (
    <div className="app">
      <Sidebar
        onCatalog={onCatalog}
        onCalendar={onCalendar}
        onNotification={onNotification}
        onSettings={onSettings}
      />

      <div className="main">
        <header className="topbar">
          <label className="search">
            <input
              type="search"
              placeholder="Поиск напоминаний..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <img src={search} alt="картинка поиска" />
          </label>

          <div className="topbar__right">
            <button
              className="bell"
              aria-label="Уведомления"
              onClick={onNotification}
            >
              <img src={notifications} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>
            {accountMenu}
          </div>
        </header>

        <main className="content">
          <div className="content__head">
            <div className="content__left">
              <div className="calendar__icon">
                <img src={calendaricon} alt="иконка календаря" />
              </div>
              <div className="classPageAndSubtitle">
                <h1 className="classPage">Календарь</h1>
                <p className="subtitle">Все важные даты в одном месте</p>
              </div>
            </div>
          </div>

          <div className="calendar__body">
            <div className="calendar-widget">
              <div className="calendar__turn">
                <button
                  className="calendar__arrow"
                  onClick={() => changeMonth(-1)}
                  aria-label="Предыдущий месяц"
                >
                  <img src={arrowleft} alt="Стрелка влево" />
                </button>
                <div className="calendar__date">
                  <span className="date">
                    {month.toLocaleString("ru-RU", { month: "long" })}
                  </span>
                  <span className="calendar__year">{year}</span>
                </div>
                <button
                  className="calendar__arrow"
                  onClick={() => changeMonth(1)}
                  aria-label="Следующий месяц"
                >
                  <img src={arrowright} alt="Стрелка вправо" />
                </button>
              </div>
              <div className="calendar__weekdays">
                <span>Пн</span>
                <span>Вт</span>
                <span>Ср</span>
                <span>Чт</span>
                <span>Пт</span>
                <span>Сб</span>
                <span>Вс</span>
              </div>
              <div className="calendar__grid">
                {Array.from({ length: offset }, (_, i) => (
                  <span key={i} />
                ))}
                {Array.from({ length: days }, (_, i) => i + 1).map((day) => (
                  <span
                    key={day}
                    className={
                      eventDays.has(day)
                        ? "calendar__day is-warning"
                        : "calendar__day"
                    }
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>
            <aside className="events-card">
              <div className="events-card__header">
                <h2 className="events-card__title">События</h2>
              </div>
              <div className="events-card__list">
                {loading && <p role="status">Загрузка…</p>}
                {error && <p role="alert">{error}</p>}
                {!loading && !error && !events.length && (
                  <p>Нет напоминаний за этот месяц</p>
                )}
                {events.map((item) => (
                  <div key={item.id} className="event-item">
                    <div className="event-item__info">
                      <div className="event-item__title">{item.title}</div>
                      <div className="event-item__meta">
                        {new Date(item.scheduled_for).toLocaleString("ru-RU")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="events-card__add" onClick={onAdd}>
                <img src={plus} alt="плюс" />
                <span className="events-card_add_text">
                  Добавить напоминание
                </span>
              </button>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
