const store = require('./local-store')

function listRestaurants(params = {}) {
  return Promise.resolve(store.listRestaurants(params))
}

function getRestaurant(id) {
  return Promise.resolve(store.getRestaurant(id))
}

function createRestaurant(data) {
  return Promise.resolve(store.createRestaurant(data))
}

function updateRestaurant(id, data) {
  return Promise.resolve(store.updateRestaurant(id, data))
}

function deleteRestaurant(id) {
  return Promise.resolve(store.deleteRestaurant(id))
}

module.exports = {
  listRestaurants,
  getRestaurant,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant
}
