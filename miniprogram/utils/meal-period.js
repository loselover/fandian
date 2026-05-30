function getCurrentMealPeriod(date = new Date()) {
  const hour = date.getHours()
  if (hour >= 5 && hour < 10) return 'breakfast'
  if (hour >= 10 && hour < 14) return 'lunch'
  if (hour >= 14 && hour < 17) return 'afternoon_tea'
  if (hour >= 17 && hour < 22) return 'dinner'
  return 'late_night'
}

module.exports = {
  getCurrentMealPeriod
}

