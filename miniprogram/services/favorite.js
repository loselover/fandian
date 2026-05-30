const store = require('./local-store')

function listFavorites() {
  return Promise.resolve(store.listFavorites())
}

function createFavorite(data) {
  return Promise.resolve(store.createFavorite(data))
}

function deleteFavorite(id) {
  return Promise.resolve(store.deleteFavorite(id))
}

module.exports = {
  listFavorites,
  createFavorite,
  deleteFavorite
}
