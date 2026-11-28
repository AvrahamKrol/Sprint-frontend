import data from '../../../data/orders-data.json'

import { storageService } from "../async-storage.service"
import { saveToStorage } from '../util.service'

export const orderService = {
    query
}

const STORAGE_KEY = 'orders'

export async function query() {
  var orders = await storageService.query(STORAGE_KEY) || data
  //console.log('S-O',orders)
  if (!orders || !orders.length) {
    orders = _createOrders(data)
  }
  return orders
}

function _createOrders(data) {
  if (!data || !data.length) return

  saveToStorage(STORAGE_KEY, data)
  return data
}