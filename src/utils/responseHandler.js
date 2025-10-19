export const successResponse = (message, data, count) => ({
  status: true,
  message,
  data,
  count: count || null
})

export const errorResponse = (message, error) => ({
  status: false,
  message,
  error
})