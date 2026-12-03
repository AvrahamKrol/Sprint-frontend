import { userService } from '../../services/user'

export const SET_USER = 'SET_USER'
export const SET_USERS = 'SET_USERS'
export const SET_WATCHED_USER = 'SET_WATCHED_USER'
export const REMOVE_USER = 'REMOVE_USER'
export const UPDATE_USER = 'UPDATE_USER'
export const CLEAR_USER = 'CLEAR_USER'

const initialState = {
  user: userService.getLoggedinUser() || null,
  users: [],
  watchedUser: null,
}

export function userReducer(state = initialState, action) {
  switch (action.type) {
    case SET_USER:
      return {
        ...state,
        user: action.user,
      }

    case CLEAR_USER:
      return {
        ...state,
        user: null,
      }

    case SET_USERS:
      return {
        ...state,
        users: action.users,
      }

    case SET_WATCHED_USER:
      return {
        ...state,
        watchedUser: action.user,
      }

    case REMOVE_USER:
      return {
        ...state,
        users: state.users.filter((user) => user._id !== action.userId),
      }

    case UPDATE_USER:
      return {
        ...state,
        user:
          state.user._id === action.user._id
            ? { ...state.user, ...action.user }
            : state.user,
        users: state.users.map((user) =>
          user._id === action.user._id ? { ...user, ...action.user } : user,
        ),
        watchedUser:
          state.watchedUser?._id === action.user._id
            ? { ...state.watchedUser, ...action.user }
            : state.watchedUser,
      }

    default:
      return state
  }
}
