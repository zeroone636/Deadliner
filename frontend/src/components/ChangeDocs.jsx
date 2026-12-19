import "./ChangeDocs.css";

export function ChangeDocs({
  document,
  changeTitle,
  changeDescription,
  setDocument,
  setChangeTitle,
  setChangeDescription,
  changeDocument,
  deleteDocument,
}) {
  return (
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
  );
}
