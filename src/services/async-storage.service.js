export const storageService = {
  query,
  get,
  post,
  put,
  remove,
}

function query(entityType, delay = 500) {
  const entities = JSON.parse(localStorage.getItem(entityType)) || []

  return new Promise((resolve) => setTimeout(() => resolve(entities), delay))
}

async function get(entityType, entityId) {
  const entities = await query(entityType)

  const entity = entities.find((entity) => entity._id === entityId)

  if (!entity) {
    throw new Error(
      `Get failed: cannot find entity ${entityId} in ${entityType}`,
    )
  }

  return entity
}

async function post(entityType, newEntity) {
  const entityToSave = {
    ...newEntity,
    _id: _makeId(),
  }

  const entities = await query(entityType)

  entities.push(entityToSave)
  _save(entityType, entities)

  return entityToSave
}

async function put(entityType, updatedEntity) {
  const entities = await query(entityType)

  const idx = entities.findIndex((entity) => entity._id === updatedEntity._id)

  if (idx < 0) {
    throw new Error(
      `Update failed: cannot find entity ${updatedEntity._id} in ${entityType}`,
    )
  }

  const entityToUpdate = {
    ...entities[idx],
    ...updatedEntity,
  }

  entities.splice(idx, 1, entityToUpdate)
  _save(entityType, entities)

  return entityToUpdate
}

async function remove(entityType, entityId) {
  const entities = await query(entityType)

  const idx = entities.findIndex((entity) => entity._id === entityId)

  if (idx < 0) {
    throw new Error(
      `Remove failed: cannot find entity ${entityId} in ${entityType}`,
    )
  }

  const [removedEntity] = entities.splice(idx, 1)

  _save(entityType, entities)

  return removedEntity
}

// Private functions

function _save(entityType, entities) {
  localStorage.setItem(entityType, JSON.stringify(entities))
}

function _makeId(length = 5) {
  return crypto.randomUUID().replaceAll('-', '').slice(0, length)
}
