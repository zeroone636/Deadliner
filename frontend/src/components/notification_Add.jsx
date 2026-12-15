import { api } from "../../api/axios";
import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "../index.css";
import "../components/notification_Add.css";
import notifications from "../img/notification_outline_dot.svg";
import search from "../img/search-normal.svg";
import backarrow from "../img/backarrow.svg";
import { Sidebar } from "./Sidebar";

export default function AddNotification({
  accountMenu,
  onBack,
  onCatalog,
  onNotification,
  onCalendar,
  onSettings,
}) {
  const {
    items: documents,
    loading,
    error,
  } = useApiList("/api/documents", "rows");
  const [documentId, setDocumentId] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [query, setQuery] = useState("");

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
      setSaveError(
        err.response?.data?.message ?? "Не удалось создать напоминание",
      );
    } finally {
      setSaving(false);
    }
  }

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
              placeholder="Поиск документов..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <img src={search} alt="картинка поиска" />
          </label>

          <div className="topbar__right">
            <button
              className="bell"
              onClick={onNotification}
              aria-label="Уведомления"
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
              <button
                type="button"
                className="AddNotification__back"
                aria-label="Назад"
                onClick={onBack}
              >
                <img src={backarrow} alt="" />
              </button>
              <div className="classPageAndSubtitle">
                <h1 className="classPage">Добавление напоминания</h1>
              </div>
            </div>
          </div>

          <form className="add__form" onSubmit={handleSubmit}>
            {loading && <p role="status">Загрузка документов…</p>}
            {error && <p role="alert">{error}</p>}
            {!loading && !error && !documents.length && (
              <p>Сначала добавьте документ в каталог.</p>
            )}
            <label className="field">
              Документ
              <select
                className="field__input"
                value={documentId}
                onChange={(e) => setDocumentId(e.target.value)}
                required
              >
                <option value="">Выберите документ</option>
                {documents
                  .filter(
                    (doc) => show(doc.title) || String(doc.id) === documentId,
                  )
                  .map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.title}
                    </option>
                  ))}
              </select>
            </label>
            <label className="field">
              Название напоминания
              <input
                className="field__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={255}
              />
            </label>
            <label className="field">
              Дата и время
              <input
                className="field__input"
                type="datetime-local"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
                required
              />
            </label>
            {saveError && <p role="alert">{saveError}</p>}
            <button
              className="btn btn--primary"
              disabled={saving || !documents.length}
            >
              Добавить напоминание
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
