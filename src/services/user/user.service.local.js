import { storageService } from '../async-storage.service'

const STORAGE_KEY_LOGGEDIN_USER = 'loggedinUser'

export const userService = {
  login,
  logout,
  signup,
  getUsers,
  getById,
  remove,
  update,
  getLoggedinUser,
  saveLoggedinUser,
}

async function getUsers() {
  const users = await storageService.query('user')

  return users.map((user) => {
    const { password, ...userWithoutPassword } = user
    return userWithoutPassword
  })
}

async function getById(userId) {
  const user = await storageService.get('user', userId)
  if (!user) return null

  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}

function remove(userId) {
  return storageService.remove('user', userId)
}

async function update(userData) {
  const user = await storageService.get('user', userData._id)

  if (!user) throw new Error('User not found')

  const updatedUser = {
    ...user,
    ...userData,
  }

  await storageService.put('user', updatedUser)

  const loggedinUser = getLoggedinUser()

  if (loggedinUser?._id === updatedUser._id) {
    saveLoggedinUser(updatedUser)
  }

  return saveUserWithoutPassword(updatedUser)
}

async function login(userCred) {
  const users = await storageService.query('user')

  const user = users.find(
    (user) =>
      user.username === userCred.username &&
      user.password === userCred.password,
  )

  if (!user) throw new Error('Invalid username or password')

  return saveLoggedinUser(user)
}

async function signup(userCred) {
  const user = {
    ...userCred,
    imgUrl:
      userCred.imgUrl ||
      'https://res.cloudinary.com/cdttbpyf/image/upload/v1797534584/premium_photo-1664536392896-cd1743f9c02c.avif',
    isSeller: false,
  }

  const newUser = await storageService.post('user', user)

  return saveLoggedinUser(newUser)
}

async function logout() {
  sessionStorage.removeItem(STORAGE_KEY_LOGGEDIN_USER)
}

function getLoggedinUser() {
  return JSON.parse(sessionStorage.getItem(STORAGE_KEY_LOGGEDIN_USER))
}

function saveLoggedinUser(user) {
  const loggedinUser = saveUserWithoutPassword(user)

  sessionStorage.setItem(
    STORAGE_KEY_LOGGEDIN_USER,
    JSON.stringify(loggedinUser),
  )

  return loggedinUser
}

function saveUserWithoutPassword(user) {
  const { password, ...userWithoutPassword } = user

  return userWithoutPassword
}
