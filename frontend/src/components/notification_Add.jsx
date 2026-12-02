import { useState } from "react";
import "../index.css";
import "../components/notification_Add.css";
import lightning from '../img/lightning.svg'
import folder from '../img/folder.svg'
import setting from '../img/setting.svg'
import coolicon from '../img/coolicon.svg'
import user from '../img/user.svg'
import notifications from '../img/notification_outline_dot.svg'
import search from '../img/search-normal.svg'
import arrowleft from '../img/arrowleft.svg'
import arrowright from '../img/arrowright.svg'
import backarrow from '../img/backarrow.svg'
import calendar from '../img/calendar.svg'
import car from '../img/car.svg'
import house from '../img/house.svg'
import file from '../img/file.svg'
import lock from '../img/lock.svg'
import card from '../img/card.svg'
import monitor from '../img/monitor.svg'

export default function Notification_Add({ onAdd, onRegister, onBack, onNotifications  }) {
  const [nav, setNav] = useState("reminders");
  const [activeCat, setActiveCat] = useState("car");
  const [title, setTitle] = useState("");
  const [selectedDay, setSelectedDay] = useState(null);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const show = (text) => !q || text.toLowerCase().includes(q);

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="sidebar__top">
          <div className="logo">DeadLiner</div>
          <button
            className="burger"
            aria-label="Меню"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <nav className="nav">
          <button
            className={`cats__item ${nav === "catalog" ? "is-active" : ""}`}
            onClick={() => {
              setNav("catalog");
              setMenuOpen(false);
            }}
          >
            <img src={folder} alt="иконка папки" />
            Каталог
          </button>

          <button
            className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
            onClick={() => {
              setNav("reminders");
              setMenuOpen(false);
            }}
          >
            <img src={coolicon} alt="иконка напоминаний" />
            Напоминания
          </button>

          <button
            className={`cats__item ${nav === "calendar" ? "is-active" : ""}`}
            onClick={() => {
              setNav("calendar");
              setMenuOpen(false);
            }}
          >
            <img src={calendar} alt="иконка календаря" />
            Календарь
          </button>

          <button
            className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
            onClick={() => {
              setNav("settings");
              setMenuOpen(false);
            }}
          >
            <img src={setting} alt="иконка настроек" />
            Настройки
          </button>
        </nav>

        <div className="promo">
          <img className="promo__bolt" src={lightning} alt="Картиинка молнии" />
          <span className="promo__muted">Следите за сроками</span>
          <strong>И будьте спокойны</strong>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <label className="search">
            <input
              type="search"
              placeholder="Поиск документов..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <img src={search} alt="картинка поиска" />
          </label>

          <div className="topbar__right">
            <button className="bell" aria-label="Уведомления">
              <img src={notifications} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>

            <button className="avatar" aria-label="Профиль" onClick={onRegister}>
              <span className="avatar__circle">
                <img src={user} alt="картинка пользователя" />
              </span>
            </button>
          </div>
        </header>

        <main className="content">
          <div className="content__head">
            <div className="content__left">
              <div className="calendar__icon">
                <img src={backarrow} alt="иконка календаря" />
              </div>
              <div className="classPageAndSubtitle">
                <h1 className="classPage">Добавление напоминания</h1>
              </div>
            </div>
          </div>

          <div className="AddNotification__body">
            <div className="content__body__left">
              <img
                src={car}
                alt="машина"
                className={activeCat === "car" ? "is-selected" : ""}
                onClick={() => setActiveCat("car")}
              />
              <img
                src={lock}
                alt="замок"
                className={activeCat === "lock" ? "is-selected" : ""}
                onClick={() => setActiveCat("lock")}
              />
              <img
                src={house}
                alt="дом"
                className={activeCat === "house" ? "is-selected" : ""}
                onClick={() => setActiveCat("house")}
              />
              <img
                src={card}
                alt="карта"
                className={activeCat === "card" ? "is-selected" : ""}
                onClick={() => setActiveCat("card")}
              />
              <img
                src={file}
                alt="файл"
                className={activeCat === "file" ? "is-selected" : ""}
                onClick={() => setActiveCat("file")}
              />
              <img
                src={monitor}
                alt="монитор"
                className={activeCat === "monitor" ? "is-selected" : ""}
                onClick={() => setActiveCat("monitor")}
              />
            </div>

            <div className="calendar__right">
              <div className="reminder-field">
                <label className="reminder-field__label" htmlFor="reminder-name">
                  Название напоминания:
                </label>
                <input
                  id="reminder-name"
                  type="text"
                  className="reminder-field__input"
                  placeholder="Гарантия на телефон"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="calendar-widget">
                <div className="calendar__turn">
                  <button className="calendar__arrow" aria-label="Предыдущий месяц">
                    <img src={arrowleft} alt="Стрелка влево" />
                  </button>

                  <div className="calendar__date">
                    <span className="date">Ноябрь</span>
                    <span className="calendar__year">2026</span>
                  </div>

                  <button className="calendar__arrow" aria-label="Следующий месяц">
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
                  <span className="calendar__day is-outside">26</span>
                  <span className="calendar__day is-outside">27</span>
                  <span className="calendar__day is-outside">28</span>
                  <span className="calendar__day is-outside">29</span>
                  <span className="calendar__day is-outside">30</span>
                  <span className="calendar__day is-outside">31</span>

                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                    <span
                      key={day}
                      className={`calendar__day ${selectedDay === day ? "is-selected" : ""}`}
                      onClick={() => setSelectedDay(day)}
                    >
                      {day}
                    </span>
                  ))}

                  <span className="calendar__day is-outside">1</span>
                  <span className="calendar__day is-outside">2</span>
                  <span className="calendar__day is-outside">3</span>
                  <span className="calendar__day is-outside">4</span>
                  <span className="calendar__day is-outside">5</span>
                  <span className="calendar__day is-outside">6</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}