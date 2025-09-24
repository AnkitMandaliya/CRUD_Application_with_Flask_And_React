// File: src/redux/reducer.js
import * as types from './actiontype'

const initialState = {
  users: [],
  user: {},
  msg: ""
}

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_USERS:
      return { ...state, users: action.payload };
    case types.GET_USER:
      return { ...state, user: action.payload };
    case types.ADD_USER:
      return { ...state, users: [...state.users, action.payload], msg: "User added successfully" };
    case types.DELETE_USER:
      return { ...state, users: state.users.filter(user => user.id !== action.payload), msg: "User deleted successfully" };
    case types.UPDATE_USER:
      const updatedUsers = state.users.map(user => user.id === action.payload.id ? action.payload : user);
      return { ...state, users: updatedUsers, msg: "User updated successfully" };
    case types.USER_ERROR:
      return { ...state, msg: action.payload };
    case types.USER_MSG:
      return { ...state, msg: action.payload };
    default:
      return state;
  }
}
export default reducer;