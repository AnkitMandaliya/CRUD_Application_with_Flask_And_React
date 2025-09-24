import * as types from './actiontype';
import axios from 'axios';

const url = "http://localhost:5000";

/* ======================
  Plain Action Creators
====================== */

export const getUsers = (users) => ({
  type: types.GET_USERS,
  payload: users,
});

export const getUser = (user) => ({
  type: types.GET_USER,
  payload: user,
});

export const addUser = (user) => ({
  type: types.ADD_USER,
  payload: user,
});

export const deleteUser = (id) => ({
  type: types.DELETE_USER,
  payload: id,
});

export const updateUser = (user) => ({
  type: types.UPDATE_USER,
  payload: user,
});

export const userError = (msg) => ({
  type: types.USER_ERROR,
  payload: msg,
});

export const userMsg = (msg) => ({
  type: types.USER_MSG,
  payload: msg,
});

export const setTotalCount = (totalCount) => ({
  type: types.SET_TOTAL_COUNT,
  payload: totalCount,
});

/* ======================
  Thunk Action Creators
  (Async API calls)
====================== */

/**
 * Loads users from the server with optional pagination and search.
 * @param {number} page - The current page number.
 * @param {number} limit - The number of users per page.
 * @param {string} searchQuery - The search query string.
 */
export const loadUsers = (page = 1, limit = 5, searchQuery = '') => {
  return function (dispatch) {
    const params = new URLSearchParams();
    params.append('_page', page);
    params.append('_limit', limit);
    if (searchQuery) {
      params.append('q', searchQuery);
    }

    axios
      .get(`${url}/users?${params.toString()}`)
      .then((resp) => {
        dispatch(getUsers(resp.data));
        // Assumes your backend returns total count in a header
        dispatch(setTotalCount(resp.headers['x-total-count']));
      })
      .catch(() => {
        dispatch(userError("Something went wrong while loading users"));
      });
  };
};

/**
 * Adds a new user to the server.
 * @param {object} user - The user object to add.
 */
export const addUserThunk = (user) => {
  return function (dispatch) {
    axios
      .post(`${url}/users`, user)
      .then((resp) => {
        dispatch(addUser(resp.data));
        dispatch(userMsg("User added successfully"));
        dispatch(loadUsers()); // Reload the list after adding
      })
      .catch(() => {
        dispatch(userError("Something went wrong while adding user"));
      });
  };
};

/**
 * Deletes a user from the server by ID.
 * @param {string|number} id - The ID of the user to delete.
 */
export const deleteUserThunk = (id) => {
  return function (dispatch) {
    axios
      .delete(`${url}/users/${id}`)
      .then(() => {
        dispatch(deleteUser(id));
        dispatch(userMsg("User deleted successfully"));
        dispatch(loadUsers()); // Reload the list after deleting
      })
      .catch(() => {
        dispatch(userError("Something went wrong while deleting user"));
      });
  };
};

/**
 * Updates an existing user on the server.
 * @param {string|number} id - The ID of the user to update.
 * @param {object} user - The updated user object.
 */
export const updateUserThunk = (user) => {
  return function (dispatch) {
    axios
      .put(`${url}/users/${user.id}`, user)
      .then((resp) => {
        dispatch(updateUser(resp.data));
        dispatch(userMsg("User updated successfully"));
        dispatch(loadUsers()); // Reload the list after updating
      })
      .catch(() => {
        dispatch(userError("Something went wrong while updating user"));
      });
  };
};

/**
 * Gets a single user from the server by ID.
 * @param {string|number} id - The ID of the user to fetch.
 */
export const getUserThunk = (id) => {
  return function (dispatch) {
    axios
      .get(`${url}/users/${id}`)
      .then((resp) => {
        dispatch(getUser(resp.data));
      })
      .catch(() => {
        dispatch(userError("Something went wrong while fetching user"));
      });
  };
};