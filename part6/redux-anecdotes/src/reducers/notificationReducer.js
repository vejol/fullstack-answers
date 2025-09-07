import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: '',
  reducers: {
    set(state, action) {
      return action.payload
    },
    clear() {
      return ''
    },
  },
})

export const setNotification = (message, duration) => {
  return async (dispatch) => {
    dispatch(notificationSlice.actions.set(message))
    setTimeout(() => {
      dispatch(notificationSlice.actions.clear())
    }, 1000 * duration)
  }
}

export default notificationSlice.reducer
