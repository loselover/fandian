const store = require('./local-store')

function getProfile() {
  return Promise.resolve(store.getProfile())
}

function updateProfile(data) {
  return Promise.resolve(store.updateProfile(data))
}

function listLocations() {
  return Promise.resolve(store.listLocations())
}

function createLocation(data) {
  return Promise.resolve(store.createLocation(data))
}

function updateLocation(id, data) {
  return Promise.resolve(store.updateLocation(id, data))
}

function deleteLocation(id) {
  return Promise.resolve(store.deleteLocation(id))
}

module.exports = {
  getProfile,
  updateProfile,
  listLocations,
  createLocation,
  updateLocation,
  deleteLocation
}
