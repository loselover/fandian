const {
  getRecommendationHistory: getLocalRecommendationHistory,
  pickRecommendation,
  sendRecommendationFeedback: sendLocalRecommendationFeedback
} = require('./local-store')

function getNextRecommendation(payload) {
  return Promise.resolve(pickRecommendation(payload))
}

function sendRecommendationFeedback(recordId, action) {
  return Promise.resolve(sendLocalRecommendationFeedback(recordId, action))
}

function getRecommendationHistory(params = {}) {
  return Promise.resolve(getLocalRecommendationHistory(params))
}

module.exports = {
  getNextRecommendation,
  sendRecommendationFeedback,
  getRecommendationHistory
}
