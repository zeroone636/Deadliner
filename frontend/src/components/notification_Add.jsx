import { api } from "../../api/axios";
import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "../index.css";
import "../components/notification_Add.css";
import lightning from '../img/lightning.svg'
import folder from '../img/folder.svg'
import setting from '../img/setting.svg'
import coolicon from '../img/coolicon.svg'
import notifications from '../img/notification_outline_dot.svg'
import search from '../img/search-normal.svg'
import backarrow from '../img/backarrow.svg'
import calendar from '../img/calendar.svg'
import monitor from '../img/monitor.svg'
import file from '../img/file.svg'
import link from '../img/link.svg'
import car from '../img/car.svg'
import card from '../img/card.svg'

export default function AddNotification({ accountMenu, onBack, onNotification, onCalendar, onSettings }) {
  const [nav] = useState("");
  const { items: documents, loading, error } = useApiList("/api/documents", "rows");
  const [documentId, setDocumentId] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const show = (text) => !q || text.toLowerCase().includes(q);

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setSaveError("");
    try {
      await api.post("/api/notifications", {
        document_id: Number(documentId),
        title: title.trim(),
        message: "",
        scheduled_for: new Date(scheduledFor).toISOString(),
      });
      onNotification();
    } catch (err) {
      setSaveError(err.response?.data?.message ?? "Не удалось создать напоминание");
    } finally {
      setSaving(false);
    }
  }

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
            onClick={onBack}
          >
            <img src={folder} alt="иконка папки" />
            Каталог
          </button>

          <button
            className={`cats__item ${nav === "reminders" ? "is-active" : ""}`}
            onClick={onNotification}
          >
            <img src={coolicon} alt="иконка напоминаний" />
            Напоминания
          </button>

          <button
            className={`cats__item ${nav === "calendar" ? "is-active" : ""}`}
            onClick={onCalendar}
          >
            <img src={calendar} alt="иконка календаря" />
            Календарь
          </button>

          <button
            className={`cats__item ${nav === "settings" ? "is-active" : ""}`}
            onClick={onSettings}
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
            <button className="bell" onClick={onNotification} aria-label="Уведомления">
              <img src={notifications} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>

            {accountMenu}
          </div>
        </header>

        <main className="content">
          <div className="content__head">
            <div className="content__left">
              <div className="calendar__icon" onClick={onCalendar}>
                <img src={backarrow} alt="иконка календаря" />
              </div>
              <div className="classPageAndSubtitle">
                <h1 className="classPage">Добавление напоминания</h1>
              </div>
            </div>
          </div>

          <form className="add__form" onSubmit={handleSubmit}>
            {loading && <p role="status">Загрузка документов…</p>}
            {error && <p role="alert">{error}</p>}
            {!loading && !error && !documents.length && <p>Сначала добавьте документ в каталог.</p>}
            <label className="field">Документ
              <select className="field__input" value={documentId} onChange={e => setDocumentId(e.target.value)} required>
                <option value="">Выберите документ</option>
                {documents.filter(doc => show(doc.title) || String(doc.id) === documentId).map(doc =>
                  <option key={doc.id} value={doc.id}>{doc.title}</option>
                )}
              </select>
            </label>
            <label className="field">Название напоминания
              <input className="field__input" value={title} onChange={e => setTitle(e.target.value)} required maxLength={255} />
            </label>
            <label className="field">Дата и время
              <input className="field__input" type="datetime-local" value={scheduledFor}
                onChange={e => setScheduledFor(e.target.value)} required />
            </label>
            {saveError && <p role="alert">{saveError}</p>}
            <button className="btn btn--primary" disabled={saving || !documents.length}>Добавить напоминание</button>
          </form>
        </main>
      </div>
    </div>
  );
}