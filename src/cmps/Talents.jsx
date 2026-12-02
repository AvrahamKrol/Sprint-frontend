import { useState } from 'react'

import { TalentImgCard } from './TalentImgCard'
import arrowRight from '../../public/icons/arrow-right.svg'
import { ArrowLink } from './ArrowLink'

const cards = [
  { id: 'product', title: 'Build your product' },
  { id: 'visuals', title: 'Create your visuals' },
  { id: 'business', title: 'Grow your business' },
]

const talentCategories = [
  {
    id: 'product',
    talents: [
      {
        id: 't1',
        field: 'development',
        src: '/img/Andrew_desktop.jpg',
        name: 'Andrew',
        rating: 5,
      },
      {
        id: 't2',
        field: 'development',
        src: '/img/Kirill_desktop.jpg',
        name: 'Kirill',
        rating: 5,
      },
      {
        id: 't3',
        field: 'development',
        src: '/img/Arnas_desktop.jpg',
        name: 'Arnas',
        rating: 5,
      },
    ],
  },
  {
    id: 'visuals',
    talents: [
      {
        id: 't4',
        field: 'design',
        src: '/img/Yael_desktop.jpg',
        name: 'Yael',
        rating: 4.8,
      },
      {
        id: 't5',
        field: 'design',
        src: '/img/Edwin_desktop.jpg',
        name: 'Edwin',
        rating: 4.9,
      },
      {
        id: 't6',
        field: 'design',
        src: '/img/Filip_desktop.jpg',
        name: 'Filip',
        rating: 4.8,
      },
    ],
  },
  {
    id: 'business',
    talents: [
      {
        id: 't7',
        field: 'marketing',
        src: '/img/Alex_desktop.jpg',
        name: 'Alex',
        rating: 5,
      },
      {
        id: 't8',
        field: 'marketing',
        src: '/img/Julia_desktop.jpg',
        name: 'Julia',
        rating: 5,
      },
      {
        id: 't9',
        field: 'marketing',
        src: '/img/Randy_desktop.jpg',
        name: 'Randy',
        rating: 4.9,
      },
    ],
  },
]

export function TalentSection() {
  const [activeCard, setActiveCard] = useState('business')

  return (
    <section className="talent-section full">
      <div className="cards-section">
        {cards.map((card) => {
          const isActive = activeCard === card.id
          const category = talentCategories.find(
            (category) => category.id === activeCard,
          )

          return (
            <article
              key={card.id}
              className={`talent-card ${isActive ? 'expanded' : 'collapsed'}`}
              onMouseEnter={() => setActiveCard(card.id)}
            >
              <h2>{card.title}</h2>
              {/* <a className="talent-link" href="#">
                <span>Show Talents</span>
                <img src="/icons/arrow-right.svg" alt="" />
              </a> */}
              <ArrowLink className="talent-link">Show Talents</ArrowLink>
              <div className="talents-container">
                {category?.talents.map((talent) => (
                  <TalentImgCard key={talent.id} talent={talent} />
                ))}
              </div>
              {/* <p>Show more talents</p> */}
              <ArrowLink className="talent-link talent-link--more">
                Show More Talents
              </ArrowLink>
            </article>
          )
        })}
      </div>
    </section>
  )
}
