import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "./notification.css";
import coolicon from "../img/coolicon.svg";
import search from "../img/search.svg";
import notifications from "../img/notification_outline_dot.svg";
import plus from "../img/plus.svg";
import file from "../img/file.svg";
import { Sidebar } from "./Sidebar";
import { TitleWithSubtitle } from "./TitleWithSubtilte";
import can from "../img/trashcan.svg"

export default function Notification({
  onCatalog,
  onNotification,
  accountMenu,
  onSettings,
  onCalendar,
  onAdd,
}) {
  const [searchText, setSearchText] = useState("");

  const {
    items: reminders,
    loading,
    error,
  } = useApiList("/api/notifications", "notifications");

  const filteredReminders = reminders.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div className="app">
      <Sidebar
        onCatalog={onCatalog}
        onCalendar={onCalendar}
        onNotification={onNotification}
        onSettings={onSettings}
      />
      <div className="wrapper">
        <header className="topbar">
          <label className="search">
            <input
              type="search"
              placeholder="Поиск документов..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <img src={search} alt="картинка поиска" />
          </label>

          <div className="topbar__right">
            <button className="bell" aria-label="Уведомления">
              <img src={notifications} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>
            {accountMenu}
          </div>
        </header>

        <main className="content">
          <TitleWithSubtitle icon={coolicon} title="Напоминания" />

          <div className="nt__body">
            {loading && <p role="status">Загрузка…</p>}
            {error && <p role="alert">{error}</p>}
            <div className="nt__list">
              {filteredReminders.map((item) => (
                <article className="nt__card" key={item.id}>
                  <div className="nt__icon">
                    <img src={file} alt="" />
                  </div>

                  <div className="nt__info">
                    <h3>{item.title}</h3>
                    <p>{item.message}</p>
                  </div>

                  <div className="nt__deadline">
                    {new Date(item.scheduled_for).toLocaleString("ru-RU")}
                  </div>

                  <span>
                    <img className="doc-date-icon" src={can} alt="мусорка" />
                  </span>
                  {/* <span className="nt__arrow">›</span> */}
                </article>
              ))}

              {!loading && !error && filteredReminders.length === 0 && (
                <p className="nt__empty">Ничего не найдено</p>
              )}
            </div>

            <button className="nt__add" onClick={onAdd}>
              <img src={plus} alt="иконка плюса" />
              <span>Добавить напоминание</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
