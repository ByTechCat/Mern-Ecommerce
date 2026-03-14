import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import axios from 'axios'

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
})
const auth = JSON.parse(localStorage.getItem('auth'))
if (auth?.token) {
  axios.defaults.headers.common['authorization'] = auth.token
}