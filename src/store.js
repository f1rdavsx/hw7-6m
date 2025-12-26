import store from 'store';

export const saveToken = (token) => {
  store.set('authToken', token);
};

export const getToken = () => {
  return store.get('authToken');
};

export const clearToken = () => {
  store.remove('authToken');
};

export default {
  saveToken, getToken, clearToken};
