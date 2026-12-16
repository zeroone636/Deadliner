import "./TitleWithSubtitle.css";

export function TitleWithSubtitle({ icon, title, subtitle }) {
  return (
    <div className="content__head">
      <div className="content__left">
        {icon ? <img src={icon} alt="" className="content__icon" /> : ""}

        <div className="content__info">
          <h1 className="content__title">{title}</h1>
          {subtitle ? <p className="content__subtitle">{subtitle}</p> : ""}
        </div>
      </div>
    </div>
  );
}
