export function TalentImgCard({ talent }) {
  return (
    <article className="talent-img-card">
      <div
        className="talent-card__image"
        style={{ backgroundImage: `url(${talent?.src})` }}
      />

      <div className="talent-card__info">
        <h3>{talent?.name}</h3>

        <div className="talent-card__rating">
          <span>★</span>
          <span>{talent?.rating}</span>
          {/* <span>({talent?.reviewsCount})</span> */}
        </div>
      </div>
    </article>
  )
}
