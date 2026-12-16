import { formatNumber } from '../helpers/formatTime'
import { getRandomIntInclusive } from '../services/util.service'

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
          <img src="/icons/white-start-icon.svg" alt="star svg" />
          <span>{formatNumber(talent?.rating)}</span>
          <span>({formatNumber(getRandomIntInclusive(300, 5000))})</span>
        </div>
      </div>
    </article>
  )
}
