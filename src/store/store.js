import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./slices/authSlice"
import parkingReducer from "./slices/parkingSlice"
import revenueReducer from "./slices/revenueSlice"
import transactionReducer from "./slices/transactionSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    parking: parkingReducer,
    revenue: revenueReducer,
    transactions: transactionReducer,
  },
})
