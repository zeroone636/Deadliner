import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "./guarantee.css";
import notification from "../img/notification_outline_dot.svg";
import search from "../img/search-normal.svg";
import plus from "../img/plus.svg";
import file from "../img/file.svg";
import { Sidebar } from "./Sidebar";
import can from "../img/trashcan.svg"

export default function Catalog({
  onCatalog,
  onAdd,
  accountMenu,
  onNotification,
  onCalendar,
  onSettings,
}) {
  const [query, setQuery] = useState("");

  const [category, setCategory] = useState("");
  const { items, loading, error } = useApiList("/api/documents", "rows");
  const filteredDocs = items.filter(
    (doc) =>
      (!category || doc.category === category) &&
      `${doc.title} ${doc.description ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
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
              placeholder="Поиск документов..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <img src={search} alt="картинка поиска" />
          </label>

          <div className="topbar__right">
            <button
              className="AddDocument"
              aria-label="добавление документа"
              onClick={onAdd}
            >
              <span className="AddDocument__dot">
                <img src={plus} alt="картинка плюса" />
              </span>
            </button>
            <button
              className="bell"
              onClick={onNotification}
              aria-label="Уведомления"
            >
              <img src={notification} alt="картинка уведомлений" />
              <span className="bell__dot" />
            </button>

            {accountMenu}
          </div>
        </header>

        <main className="content">
          <div className="content__head">
            <div className="classPageAndSubtitle">
              <h1 className="classPage">Каталог документов</h1>
              <p className="subtitle">Документы и сроки их действия</p>
            </div>
          </div>

          <section className="docs-section">
            <div className="docs-filter">
              <label className="docs-filter__label" htmlFor="docs-category">
                Категория
              </label>
              <select
                id="docs-category"
                className="docs-filter__select"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">Все категории</option>
                <option value="warranty">Гарантии</option>
                <option value="insurance">Страховки</option>
                <option value="contracts">Договоры</option>
                <option value="cards">Карты</option>
                <option value="other">Прочее</option>
              </select>
            </div>

            <div className="docs-list">
              {loading ? (
                <p role="status">Загрузка…</p>
              ) : error ? (
                <p role="alert">{error}</p>
              ) : filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <article key={doc.id} className="doc-card">
                    <div className="doc-card__head">
                      <span>Название</span>
                      <span>Описание</span>
                      <span>Дата выдачи</span>
                      <span>Дата завершения</span>
                    </div>

                    <div className="doc-card__body">
                      <div className="doc-name-wrap">
                        <img className="doc-icon" src={file} alt="" />
                        <span className="doc-title">{doc.title}</span>
                      </div>

                      <p className="doc-desc">{doc.description}</p>
                      <span className="doc-date">
                        {new Date(doc.issue_date).toLocaleDateString("ru-RU")}
                      </span>
                      <span className="doc-date">
                        {new Date(doc.expire_date).toLocaleDateString("ru-RU")}
                      </span>
                      <img className="doc-date-icon" src={can} alt="мусорка" />
                    </div>
                  </article>
                ))
              ) : (
                <p className="empty">Документы не найдены</p>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
