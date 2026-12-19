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
  const clearFields = () => {
    setDocument(null);
    setChangeCategory("");
    setChangeTitle("");
    setChangeDescription("");
    setChangeIssueDate("");
    setChangeExpireDate("");
  };

  console.log(
    new Date(changeIssueDate).toISOString(),
    new Date(changeExpireDate).toISOString(),
  );
  console.log(document);

  return (
    <div className="document__background">
      <div className="document__header">
        <h2>{document.title}</h2>
        <button onClick={clearFields}>x</button>
      </div>
      <select
        value={changeCategory}
        onChange={(e) => setChangeCategory(e.target.value)}
      >
        <option value="warranty">Гарантии</option>
        <option value="insurance">Страховки</option>
        <option value="contracts">Договоры</option>
        <option value="cards">Карты</option>
        <option value="other">Прочее</option>
      </select>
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
      <input
        type="date"
        value={changeIssueDate}
        onChange={(e) => setChangeIssueDate(e.target.value)}
        required
      />
      <input
        type="date"
        min={changeIssueDate}
        value={changeExpireDate}
        onChange={(e) => setChangeExpireDate(e.target.value)}
        required
      />
      <button
        onClick={() => {
          changeDocument(
            document.id,
            changeCategory,
            changeTitle,
            changeDescription,
            new Date(changeIssueDate).toISOString(),
            new Date(changeExpireDate).toISOString(),
          );
          clearFields();
        }}
      >
        Change
      </button>

      <button
        onClick={() => {
          deleteDocument(document.id);
          clearFields();
        }}
      >
        Delete
      </button>
    </div>
  );
}
