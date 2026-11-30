import { useState } from "react";
import "../index.css";
import "../components/calendar.css";
import lightning from '../img/lightning.svg'
import folder from '../img/folder.svg'
import calendar from '../img/calendar.svg'
import setting from '../img/setting.svg'
import coolicon from '../img/coolicon.svg'
import user from '../img/user.svg'
import notifications from '../img/notification_outline_dot.svg'
import search from '../img/search-normal.svg'
import calendaricon from '../img/calendar.svg'
import arrowleft from '../img/arrowleft.svg'
import arrowright from '../img/arrowright.svg'
import orangecar from '../img/orangecar.svg'
import house from '../img/house.svg'
import redocument from '../img/redocument.svg'
import plus from '../img/plus.svg'

export default function Calendar({ onAdd, onRegister }) {
  const [nav, setNav] = useState("catalog");
  const [activeCat, setActiveCat] = useState("warranty");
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
            onClick={() => { setNav("catalog"); setMenuOpen(false); }}
          >
            <img src={folder} alt="иконка папки" />
            Каталог
          </button>

          <button
            className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
            onClick={() => { setNav("reminders"); setMenuOpen(false); }}
          >
            <img src={coolicon} alt="иконка напоминаний" />
            Напоминания
          </button>

          <button
            className={`cats__item ${nav === "calendar" ? "is-active" : ""}`}
            onClick={() => { setNav("calendar"); setMenuOpen(false); }}
          >
            <img src={calendar} alt="иконка календаря" />
            Календарь
          </button>

          <button
            className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
            onClick={() => { setNav("settings"); setMenuOpen(false); }}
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
                <img src={calendaricon} alt="иконка календаря"/>
              </div>
             <div className="classPageAndSubtitle">
              <h1 className="classPage">Календарь</h1>
              <p className="subtitle">
                Все важные даты в одном месте
              </p>
              </div> 
            </div>
            <div className="crumbs">
              Главная / <strong>Календарь</strong>
            </div>
          </div>

          <div className="content__body">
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
                  <span className="calendar__day">1</span>

                  <span className="calendar__day">2</span>
                  <span className="calendar__day">3</span>
                  <span className="calendar__day">4</span>
                  <span className="calendar__day">5</span>
                  <span className="calendar__day">6</span>
                  <span className="calendar__day">7</span>
                  <span className="calendar__day">8</span>

                  <span className="calendar__day">9</span>
                  <span className="calendar__day">10</span>
                  <span className="calendar__day">11</span>
                  <span className="calendar__day">12</span>
                  <span className="calendar__day">13</span>
                  <span className="calendar__day">14</span>
                  <span className="calendar__day">15</span>

                  <span className="calendar__day">16</span>
                  <span className="calendar__day">17</span>
                  <span className="calendar__day">18</span>
                  <span className="calendar__day">19</span>
                  <span className="calendar__day">20</span>
                  <span className="calendar__day">21</span>
                  <span className="calendar__day">22</span>

                  <span className="calendar__day">23</span>
                  <span className="calendar__day">24</span>
                  <span className="calendar__day is-urgent">25</span>
                  <span className="calendar__day is-warning">26</span>
                  <span className="calendar__day">27</span>
                  <span className="calendar__day">28</span>
                  <span className="calendar__day">29</span>

                  <span className="calendar__day">30</span>
                  <span className="calendar__day is-outside">1</span>
                  <span className="calendar__day is-outside">2</span>
                  <span className="calendar__day is-outside">3</span>
                  <span className="calendar__day is-outside">4</span>
                  <span className="calendar__day is-outside">5</span>
                  <span className="calendar__day is-outside">6</span>
               </div>
            </div>
             <aside className="events-card">
              <div className="events-card__header">
              <h2 className="events-card__title">События</h2>
              </div>
              <div className="events-card__list">
                <div className="event-item">
                  <div className="event-item__icon">
                    <img src={orangecar} alt="иконка машины" />
                  </div>
                  <div className="event-item__info">
                    <div className="event-item__title">Застраховать автомобиль</div>
                    <div className="event-item__meta is-warning">
                      Истекает через 9 дней<br />(26.11.2026)
                    </div>
                  </div>
                </div>
                <div className="event-item">
                  <div className="event-item__icon">
                    <img src={house} alt="иконка дома" />
                  </div>
                  <div className="event-item__info">
                    <div className="event-item__title">Оплатить ипотеку</div>
                    <div className="event-item__meta">
                      Истекает через 30 дней<br />(16.12.2026)
                    </div>
                  </div>
                </div>
                <div className="event-item">
                  <div className="event-item__icon is-urgent">
                    <img src={redocument} alt="иконка документа" />
                  </div>
                  <div className="event-item__info">
                    <div className="event-item__title">Оплатить ипотеку</div>
                    <div className="event-item__meta is-urgent">
                      Истекает через 2 дней<br />(18.11.2026)
                    </div>
                  </div>
                </div>
              </div>
                <button className="events-card__add" onClick={onAdd}>
                  <img src={plus} alt="плюс" />
                  <span className="events-card_add_text">Добавить напоминание</span>
                </button>
             </aside>
          </div>
        </main>
      </div>
    </div>
  );
}