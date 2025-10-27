import { createSlice } from "@reduxjs/toolkit"

// Generate mock transaction data
const generateMockTransactions = () => {
  const transactions = []
  const plates = [
    "KA01AB1234",
    "MH02CD5678",
    "DL03EF9012",
    "TN04GH3456",
    "KL05IJ7890",
    "AP06KL1234",
    "TS07MN5678",
    "GJ08OP9012",
  ]
  const statuses = ["Completed", "Processing"]

  for (let i = 0; i < 20; i++) {
    const id = `TX${String(i + 1).padStart(5, "0")}`
    const plate = plates[Math.floor(Math.random() * plates.length)]
    const amount = Math.floor(Math.random() * 200) + 50
    const hour = Math.floor(Math.random() * 12) + 1
    const minute = Math.floor(Math.random() * 60)
    const ampm = Math.random() > 0.5 ? "AM" : "PM"
    const time = `${hour}:${String(minute).padStart(2, "0")} ${ampm}`
    const status = Math.random() > 0.2 ? statuses[0] : statuses[1]

    transactions.push({
      id,
      plate,
      amount,
      time,
      status,
    })
  }

  return transactions
}

const initialState = {
  transactions: generateMockTransactions(),
  loading: false,
  error: null,
}

export const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload)
    },
    updateTransactionStatus: (state, action) => {
      const { id, status } = action.payload
      state.transactions = state.transactions.map((transaction) => {
        if (transaction.id === id) {
          return { ...transaction, status }
        }
        return transaction
      })
    },
    setTransactionsLoading: (state, action) => {
      state.loading = action.payload
    },
    setTransactionsError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { addTransaction, updateTransactionStatus, setTransactionsLoading, setTransactionsError } =
  transactionSlice.actions

// Selectors
export const selectAllTransactions = (state) => state.transactions.transactions
export const selectRecentTransactions = (state) => state.transactions.transactions.slice(0, 5)
export const selectTransactionsLoading = (state) => state.transactions.loading
export const selectTransactionsError = (state) => state.transactions.error

export default transactionSlice.reducer
