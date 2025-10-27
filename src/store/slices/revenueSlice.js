import { createSlice } from "@reduxjs/toolkit"

// Initial revenue data
const initialState = {
  today: 2450.75,
  yesterday: 2100.5,
  percentChange: 16.7,
  target: 3000,
  weekly: [1850, 2100, 1950, 2300, 2450, 2100, 2450.75],
  monthly: [
    { month: "Jan", amount: 45000 },
    { month: "Feb", amount: 48000 },
    { month: "Mar", amount: 52000 },
    { month: "Apr", amount: 49000 },
    { month: "May", amount: 53000 },
    { month: "Jun", amount: 58000 },
    { month: "Jul", amount: 62000 },
  ],
  processingRate: 98.5,
  manualInterventions: 3,
  avgProcessingTime: 2.8,
  processingImprovement: 0.4,
  loading: false,
  error: null,
}

export const revenueSlice = createSlice({
  name: "revenue",
  initialState,
  reducers: {
    updateTodayRevenue: (state, action) => {
      state.today = action.payload
      state.percentChange = ((state.today - state.yesterday) / state.yesterday) * 100
      state.weekly[state.weekly.length - 1] = action.payload
    },
    updateProcessingStats: (state, action) => {
      const { processingRate, manualInterventions, avgProcessingTime } = action.payload
      state.processingRate = processingRate
      state.manualInterventions = manualInterventions
      state.avgProcessingTime = avgProcessingTime
    },
    setRevenueLoading: (state, action) => {
      state.loading = action.payload
    },
    setRevenueError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { updateTodayRevenue, updateProcessingStats, setRevenueLoading, setRevenueError } = revenueSlice.actions

// Selectors
export const selectRevenueData = (state) => state.revenue
export const selectTodayRevenue = (state) => state.revenue.today
export const selectRevenuePercentChange = (state) => state.revenue.percentChange
export const selectWeeklyRevenue = (state) => state.revenue.weekly
export const selectMonthlyRevenue = (state) => state.revenue.monthly
export const selectProcessingRate = (state) => state.revenue.processingRate
export const selectAvgProcessingTime = (state) => state.revenue.avgProcessingTime
export const selectRevenueLoading = (state) => state.revenue.loading
export const selectRevenueError = (state) => state.revenue.error

export default revenueSlice.reducer
