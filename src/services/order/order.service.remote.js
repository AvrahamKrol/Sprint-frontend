import { httpService } from '../http.service.js'

export const orderService = {
  query,
  getById,
  update,
  add,
}

async function query(filterBy = {}) {
  return httpService.get('order', filterBy)
}

function getById(orderId) {
  return httpService.get(`order/${orderId}`)
}

async function update(order) {
  return httpService.put(`order/${order._id}`, order)
}

async function add(order) {
  return httpService.post('order', order)
}
