import { Link } from 'react-router-dom'

import { Carousel } from './Caruosel'

export function GigPreview({ gig, onUpdateGig, onRemoveGig }) {
  const avatarImg =
    gig?.owner?.imgUrl ||
    'https://res.cloudinary.com/z6rg2bwn/image/upload/v1794993705/be04c8e5-2fee-4bfb-ad1a-8c2a969a1ffc.webp'

  function isCenterDiamondEmpty(level) {
    if (level === 'Level 1') return '/icons/empty-diamond-icon.png'
    if (level === 'Level 2') return '/icons/diamond-icon.png'
    if (level === 'Top Rated') return '/icons/diamond-icon.png'
  }

  return (
    <Link to={`/gig/${gig._id}`}>
      <article className="gig-preview">
        <Carousel gig={gig} />
        <div>
          {gig.owner && (
            <div className="owner-name-div">
              <div className="owner-name-img">
                <img className="owner-img" src={avatarImg} alt="owner image" />
                <p className="gig-owner">{gig.owner.fullName} </p>
              </div>

              <div
                className={
                  gig.owner.level === 'Top Rated'
                    ? 'level-div orange'
                    : 'level-div'
                }
              >
                <p>{gig.owner.level}</p>

                <div className="dimond-div">
                  <img
                    className="dimond-img"
                    src="/icons/diamond-icon.png"
                    width={10}
                    height={10}
                  />
                  <img
                    className="dimond-img"
                    src={isCenterDiamondEmpty(gig.owner.level)}
                    width={10}
                    height={10}
                  />
                  <img
                    className="dimond-img"
                    src={
                      gig.owner.level === 'Top Rated'
                        ? '/icons/diamond-icon.png'
                        : '/icons/empty-diamond-icon.png'
                    }
                    width={11}
                    height={11}
                  />
                </div>
              </div>
            </div>
          )}
          <p href="" className="gig-p">
            {gig.title + ' ' + gig.description}
          </p>

          <div className="rate-div">
            <img className="rate-star" src="/icons/star.png" alt="" />
            <p className="rate-num">{gig.owner.rate}</p>
          </div>
          <div className="card-end">
            <p className="price">
              From{' '}
              <div className="flex">
                <img src="/icons/shekel-icon.png" alt="" />
                {gig.price}
              </div>
            </p>
            {/* {(
              <div className="actions">
                <button onClick={() => onUpdateGig(gig)}>Edit</button>
                <button onClick={() => onRemoveGig(gig._id)}>x</button>
              </div>
            )} */}
          </div>
        </div>
      </article>
    </Link>
  )
}
