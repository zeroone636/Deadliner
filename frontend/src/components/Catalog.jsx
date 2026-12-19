import { api } from "../../api/axios";
import { useApiList } from "../../api/useApiList";
import { useState } from "react";
import "./catalog.css";
import notification from "../img/notification_outline_dot.svg";
import search from "../img/search.svg";
import plus from "../img/plus.svg";
import file from "../img/file.svg";
import { Sidebar } from "./Sidebar";
import { TitleWithSubtitle } from "./TitleWithSubtilte";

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
  const [document, setDocument] = useState(null);
  const [changeTitle, setChangeTitle] = useState("");
  const [changeDescription, setChangeDescription] = useState("");

  const { items, loading, error, setItems } = useApiList(
    "/api/documents",
    "rows",
  );

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const changeItem = (id, category, title, description) => {
    const findItem = items.find((item) => item.id === id);

    setItems((prev) =>
      prev.map((item) =>
        item.id === findItem.id
          ? {
              ...item,
              category,
              title,
              description,
            }
          : item,
      ),
    );
  };

  const deleteDocument = async (id) => {
    try {
      const response = await api.delete(`/api/documents/${id}`);
      deleteItem(id);

      console.log(response.data?.message);
    } catch (error) {
      console.error(error);
    }
  };

  const changeDocument = async (id, category, title, description) => {
    try {
      const response = await api.post(`/api/documents/change-document/${id}`, {
        category,
        title,
        description,
      });

      changeItem(id, category, title, description);

      console.log(response.data?.message);
    } catch (error) {
      console.error(error);
    }
  };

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

      <div className="wrapper">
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
          <TitleWithSubtitle
            title="Каталог документов"
            subtitle="Документы и сроки их действия"
          />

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
                  <article
                    key={doc.id}
                    className="doc-card"
                    onClick={() => {
                      setDocument(doc);
                      setChangeTitle(doc.title);
                      setChangeDescription(doc.description);
                    }}
                  >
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
                    </div>
                  </article>
                ))
              ) : (
                <p className="empty">Документы не найдены</p>
              )}
            </div>
            {document ? (
              <div className="document__background">
                <div className="document__header">
                  <h2>{document.title}</h2>
                  <button
                    onClick={() => {
                      setDocument(null);
                      setChangeTitle("");
                      setChangeDescription("");
                    }}
                  >
                    x
                  </button>
                </div>
                <input
                  type="text"
                  value={changeTitle}
                  onChange={(e) => setChangeTitle(e.target.value)}
                />
                <input
                  type="text"
                  value={changeDescription}
                  onChange={(e) => setChangeDescription(e.target.value)}
                />
                {/* LATER CHANGE DOCUMENT.CATALOG ON NEW HOOK CHANGECATALOG*/}
                <button
                  onClick={() => {
                    changeDocument(
                      document.id,
                      document.catalog,
                      changeTitle,
                      changeDescription,
                    );
                    setDocument(null);
                    setChangeDescription("");
                    setChangeTitle("");
                  }}
                >
                  Change
                </button>

                <button
                  onClick={() => {
                    deleteDocument(document.id);
                    setDocument(null);
                    setChangeDescription("");
                    setChangeTitle("");
                  }}
                >
                  Delete
                </button>
              </div>
            ) : (
              ""
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
