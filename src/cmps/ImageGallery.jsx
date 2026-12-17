import { useState } from 'react'

export function ImageGallery({ images = [] }) {
  const [activeImage, setActiveImage] = useState(0)
  return (
    <>
      <div className="gallery-stage">
        <div className="main-image">
          <div
            className="slide-track"
            style={{ transform: `translateX(-${activeImage * 100}%)` }}
          >
            {images.map((img, idx) => (
              <img key={img} src={img} alt={`Gig preview ${idx + 1}`} />
            ))}
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="slide-btn prev"
              onClick={() =>
                setActiveImage((i) => (i - 1 + images.length) % images.length)
              }
            />
            <button
              type="button"
              className="slide-btn next"
              onClick={() => setActiveImage((i) => (i + 1) % images.length)}
            />
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="gallery-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={activeImage === index ? 'active' : ''}
              onClick={() => setActiveImage(index)}
            />
          ))}
        </div>
      )}

      <div className="thumbnails">
        {images?.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Preview ${index + 1}`}
            className={activeImage === index ? 'active' : ''}
            onClick={() => setActiveImage(index)}
          />
        ))}
      </div>
    </>
  )
}
