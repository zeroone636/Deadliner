import { useEffect, useRef } from "react";
import "./addDocument.css";
import "./ChangeDocs.css";

export function ChangeDocs({
  document,
  changeCategory,
  changeTitle,
  changeDescription,
  changeIssueDate,
  changeExpireDate,
  setChangeCategory,
  setDocument,
  setChangeTitle,
  setChangeDescription,
  setChangeIssueDate,
  setChangeExpireDate,
  changeDocument,
  deleteDocument,
}) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const clearFields = () => {
    setDocument(null);
    setChangeCategory("");
    setChangeTitle("");
    setChangeDescription("");
    setChangeIssueDate("");
    setChangeExpireDate("");
  };

  function handleSubmit(event) {
    event.preventDefault();
    changeDocument(
      document.id,
      changeCategory,
      changeTitle,
      changeDescription,
      new Date(changeIssueDate).toISOString(),
      new Date(changeExpireDate).toISOString(),
    );
    clearFields();
  }

  return (
    <dialog
      ref={dialog}
      className="document"
      aria-labelledby="document-title"
      onCancel={clearFields}
    >
      <div className="document__header">
        <h2 id="document-title">Редактирование документа</h2>
        <button className="document__close" aria-label="Закрыть" onClick={clearFields}>
          ×
        </button>
      </div>

      <form className="document__form" onSubmit={handleSubmit}>
        <div className="field">
          <label className="field__label" htmlFor="doc-name">
            Название документа
          </label>
          <input
            id="doc-name"
            className="field__input"
            type="text"
            value={changeTitle}
            onChange={(e) => setChangeTitle(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="doc-desc">
            Описание
          </label>
          <input
            id="doc-desc"
            className="field__input"
            type="text"
            value={changeDescription ?? ""}
            onChange={(e) => setChangeDescription(e.target.value)}
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="doc-category">
            Категория
          </label>
          <select
            id="doc-category"
            className="field__input field__select"
            value={changeCategory}
            onChange={(e) => setChangeCategory(e.target.value)}
          >
            <option value="warranty">Гарантии</option>
            <option value="insurance">Страховки</option>
            <option value="contracts">Договоры</option>
            <option value="cards">Карты</option>
            <option value="other">Прочее</option>
          </select>
        </div>

        <div className="document__dates">
          <div className="field">
            <label className="field__label" htmlFor="doc-issue">
              Дата выдачи
            </label>
            <input
              id="doc-issue"
              className="field__input"
              type="date"
              value={changeIssueDate}
              onChange={(e) => setChangeIssueDate(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="doc-date">
              Дата окончания
            </label>
            <input
              id="doc-date"
              className="field__input"
              type="date"
              min={changeIssueDate}
              value={changeExpireDate}
              onChange={(e) => setChangeExpireDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="add__actions">
          <button
            type="button"
            className="btn btn--ghost document__delete"
            onClick={() => {
              deleteDocument(document.id);
              clearFields();
            }}
          >
            Удалить
          </button>
          <button type="submit" className="btn btn--primary">
            Сохранить изменения
          </button>
        </div>
      </form>
    </dialog>
  );
}
