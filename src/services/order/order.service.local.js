import data from '../../../data/orders-data.json'

import { storageService } from '../async-storage.service'
import { saveToStorage } from '../util.service'

export const orderService = {
  query,
  getById,
  update,
  add,
}

const STORAGE_KEY = 'orders'

async function query() {
  var orders = (await storageService.query(STORAGE_KEY)) || data
  if (!orders || !orders.length) {
    orders = _createOrders(data)
  }
  return orders
}

async function getById(orderId) {
  return await storageService.get(STORAGE_KEY, orderId)
}

async function update(order) {
  return await storageService.put(STORAGE_KEY, order)
}

async function add(order) {
  return await storageService.post(STORAGE_KEY, order)
}

function _createOrders(data) {
  if (!data || !data.length) return

  saveToStorage(STORAGE_KEY, data)
  return data
}
