import data from '../../../data/gigs-data.json'

import { storageService } from '../async-storage.service'
import {
  makeId,
  saveToStorage,
  getRandomIntInclusive,
  makeLorem,
} from '../util.service'
import { userService } from '../user'

const STORAGE_KEY = 'gig'

export const gigTags = [
  'Programming & Tech',
  'Graphics & Design',
  'Digital Marketing',
  'Writing & Translation',
  'Video & Animation',
  'AI Services',
  'Music & Audio',
  'Business',
  'Consulting',
]

export const gigService = {
  query,
  getById,
  save,
  remove,
  addGigMsg,
  setEmptyFilterBy,
}
window.cs = gigService

async function query(filterBy = { txt: ''}) {

  var gigs = await storageService.query(STORAGE_KEY)
  if (!gigs || !gigs.length) {
    gigs = _createGigs(data)
  }

  const { txt, tag, budget, deliveryTime, sortBy } = filterBy

  if (txt) {
    const words = txt.trim().toLowerCase().split(/\s+/)

    gigs = gigs.filter((gig) => {
      const searchable = [
        gig.title,
        gig.owner?.fullName,
        gig.description,
        ...(gig.tags || []),
      ]
        .join(' ')
        .toLowerCase()

      return words.every((word) => searchable.includes(word))
    })
  }

  // if (budget) {
  //   gigs = gigs.filter((gig) => gig.price >= minPrice)
  // }

  if (tag) {
    gigs = gigs.filter((gig) => gig.tags.includes(tag))
  }

  gigs.sort((gig1, gig2) => gig2.owner.rate - gig1.owner.rate)

  return gigs
}

function getById(gigId) {
  return storageService.get(STORAGE_KEY, gigId)
}

async function remove(gigId) {
  await storageService.remove(STORAGE_KEY, gigId)
}

async function save(gig) {
  var savedGig
  if (gig._id) {
    savedGig = await storageService.put(STORAGE_KEY, gig)
  } else {
    console.log('gig',gig)
    var owner = userService.getLoggedinUser()

    delete owner.username
    delete owner.password

    const gigToSave = {
      title: gig.title,
      description: gig.description,
      price: gig.price,
      about: makeLorem(200),
      owner: {
        _id: owner._id,
        fullName: owner.fullName,
        imgUrl: owner.imgUrl,
        level: 'Top Rated',
        rate: getRandomIntInclusive(3, 5),
      },
      likedByUsers: [],
      imgUrls: [
        gig.imgUrl ||
          'https://res.cloudinary.com/z6rg2bwn/image/upload/v1795425035/36f2c80749eb69bc80aca7bb9c76b41f8dc589cc.webp',
        'https://res.cloudinary.com/z6rg2bwn/image/upload/v1795244092/d387c66efa952c73c90213927c3383aeaf0f73a9.webp',
        'https://res.cloudinary.com/z6rg2bwn/image/upload/v1795239833/Dashboard100.webp',
      ],
      tags: gig.tags || [],
      packages: _createPackages(gig.price, gig.description),
    }

    savedGig = await storageService.post(STORAGE_KEY, gigToSave)
  }
  return savedGig
}

async function addGigMsg(gigId, txt) {
  const gig = await getById(gigId)

  const msg = {
    id: makeId(),
    by: userService.getLoggedinUser(),
    txt,
  }
  gig.msgs.push(msg)
  await storageService.put(STORAGE_KEY, gig)

  return msg
}

function setEmptyFilterBy() {
  return {
    txt: '',
    price: 0,
    tag: '',
  }
}

function _createGigs(data) {
  if (!data || !data.length) return

  saveToStorage(STORAGE_KEY, data)
  return data
}

function _createPackages(price, description) {
  return [
    {
      type: 'basic',
      title: 'Basic',
      price,
      deliveryTime: getRandomIntInclusive(1, 3),
      revisions: getRandomIntInclusive(1, 2),
      description,
    },
    {
      type: 'standard',
      title: 'Standard',
      price: getRandomIntInclusive(price + 20, price + 50),
      deliveryTime: getRandomIntInclusive(3, 5),
      revisions: getRandomIntInclusive(2, 4),
      description,
    },
    {
      type: 'premium',
      title: 'Premium',
      price: getRandomIntInclusive(price + 50, price + 100),
      deliveryTime: getRandomIntInclusive(6, 8),
      revisions: getRandomIntInclusive(5, 7),
      description,
    },
  ]
}
