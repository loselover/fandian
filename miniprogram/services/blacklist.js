const store = require('./local-store')

function listBlacklist() {
  return Promise.resolve(store.listBlacklist())
}

function createBlacklistItem(data) {
  return Promise.resolve(store.createBlacklistItem(data))
}

function deleteBlacklistItem(id) {
  return Promise.resolve(store.deleteBlacklistItem(id))
}

module.exports = {
  listBlacklist,
  createBlacklistItem,
  deleteBlacklistItem
}
