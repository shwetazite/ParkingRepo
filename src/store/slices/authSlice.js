import { createSlice } from "@reduxjs/toolkit"
import toast from "react-hot-toast"

// Mock user data - in a real app, this would come from a database
const mockUsers = [
  {
    id: "admin-1",
    email: "admin@smartpark.com",
    password: "admin123", // In a real app, passwords would be hashed
    name: "Admin User",
    role: "admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
  },
  {
    id: "owner-1",
    email: "owner@smartpark.com",
    password: "owner123",
    name: "Parking Owner",
    role: "owner",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=owner",
    parkingLots: [
      {
        id: "lot-1",
        name: "Downtown Parking",
        capacity: 120,
        rows: 10,
        columns: 12,
        farePerHour: 50,
        location: "City Center",
        earnings: 45600,
        totalCameras: 3,
        cameras: [
          { id: "main", name: "Main Camera", location: "Overview" },
          { id: "entry", name: "Entry Gate", location: "Entry" },
          { id: "exit", name: "Exit Gate", location: "Exit" },
        ],
        sections: [
          { id: "A", rows: 5, columns: 6, name: "Section A" },
          { id: "B", rows: 5, columns: 6, name: "Section B" },
        ],
      },
    ],
  },
]

// Check if user is already logged in (from localStorage)
const storedUser = localStorage.getItem("currentUser")
const initialUser = storedUser ? JSON.parse(storedUser) : null

const initialState = {
  currentUser: initialUser,
  users: mockUsers,
  loading: false,
  error: null,
}

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.loading = false
      state.currentUser = action.payload
      state.error = null
    },
    loginFailure: (state, action) => {
      state.loading = false
      state.error = action.payload
    },
    logout: (state) => {
      state.currentUser = null
      localStorage.removeItem("currentUser")
      toast.success("Logged out successfully")
    },
    registerParkingOwner: (state, action) => {
      if (state.currentUser?.role !== "admin") {
        toast.error("Only admins can register parking owners")
        return
      }

      const ownerExists = state.users.some((user) => user.email === action.payload.email)
      if (ownerExists) {
        toast.error("A user with this email already exists")
        return
      }

      const owner = {
        id: `owner-${state.users.length + 1}`,
        ...action.payload,
        role: "owner",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${action.payload.name}`,
        parkingLots: [],
      }

      state.users.push(owner)
      toast.success(`Parking owner ${action.payload.name} created successfully`)
    },
    updateParkingOwner: (state, action) => {
      if (state.currentUser?.role !== "admin") {
        toast.error("Only admins can update parking owners")
        return
      }

      const { ownerId, updatedData } = action.payload
      state.users = state.users.map((user) => {
        if (user.id === ownerId) {
          return { ...user, ...updatedData }
        }
        return user
      })

      toast.success("Parking owner updated successfully")
    },
    deleteParkingOwner: (state, action) => {
      if (state.currentUser?.role !== "admin") {
        toast.error("Only admins can delete parking owners")
        return
      }

      state.users = state.users.filter((user) => user.id !== action.payload)
      toast.success("Parking owner deleted successfully")
    },
    addParkingLot: (state, action) => {
      if (state.currentUser?.role !== "owner") {
        toast.error("Only parking owners can add parking lots")
        return
      }

      const newParkingLot = {
        id: `lot-${Date.now()}`,
        ...action.payload,
        earnings: 0,
      }

      state.users = state.users.map((user) => {
        if (user.id === state.currentUser.id) {
          const updatedUser = {
            ...user,
            parkingLots: [...(user.parkingLots || []), newParkingLot],
          }

          // Update current user state if this is the logged-in user
          if (state.currentUser.id === user.id) {
            const { password, ...userWithoutPassword } = updatedUser
            state.currentUser = userWithoutPassword
            localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
          }

          return updatedUser
        }
        return user
      })

      toast.success(`Parking lot ${action.payload.name} added successfully`)
    },
    updateParkingLot: (state, action) => {
      if (state.currentUser?.role !== "owner") {
        toast.error("Only parking owners can update parking lots")
        return
      }

      const { parkingLotId, updatedData } = action.payload

      state.users = state.users.map((user) => {
        if (user.id === state.currentUser.id) {
          const updatedParkingLots = user.parkingLots.map((lot) => {
            if (lot.id === parkingLotId) {
              return { ...lot, ...updatedData }
            }
            return lot
          })

          const updatedUser = {
            ...user,
            parkingLots: updatedParkingLots,
          }

          // Update current user state if this is the logged-in user
          if (state.currentUser.id === user.id) {
            const { password, ...userWithoutPassword } = updatedUser
            state.currentUser = userWithoutPassword
            localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
          }

          return updatedUser
        }
        return user
      })

      toast.success("Parking lot updated successfully")
    },
  },
})

// Action creators
export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  registerParkingOwner,
  updateParkingOwner,
  deleteParkingOwner,
  addParkingLot,
  updateParkingLot,
} = authSlice.actions

// Thunk for login
export const login = (email, password) => (dispatch, getState) => {
  dispatch(loginStart())

  const { users } = getState().auth
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    // Remove password from user object before storing
    const { password, ...userWithoutPassword } = user
    dispatch(loginSuccess(userWithoutPassword))
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
    toast.success(`Welcome back, ${user.name}!`)
    return true
  } else {
    dispatch(loginFailure("Invalid email or password"))
    toast.error("Invalid email or password")
    return false
  }
}

// Selectors
export const selectCurrentUser = (state) => state.auth.currentUser
export const selectIsAdmin = (state) => state.auth.currentUser?.role === "admin"
export const selectIsOwner = (state) => state.auth.currentUser?.role === "owner"
export const selectLoading = (state) => state.auth.loading
export const selectError = (state) => state.auth.error

export const selectAllParkingOwners = (state) => {
  if (state.auth.currentUser?.role !== "admin") {
    return []
  }
  return state.auth.users.filter((user) => user.role === "owner")
}

export const selectAllParkingLots = (state) => {
  if (state.auth.currentUser?.role !== "admin") {
    return []
  }

  const allLots = []
  state.auth.users.forEach((user) => {
    if (user.role === "owner" && user.parkingLots) {
      user.parkingLots.forEach((lot) => {
        allLots.push({
          ...lot,
          ownerName: user.name,
          ownerId: user.id,
        })
      })
    }
  })

  return allLots
}

export const selectMyParkingLots = (state) => {
  if (state.auth.currentUser?.role !== "owner") {
    return []
  }

  const owner = state.auth.users.find((user) => user.id === state.auth.currentUser.id)
  return owner?.parkingLots || []
}

export default authSlice.reducer
