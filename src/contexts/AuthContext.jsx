"use client"

import { createContext, useContext, useState, useEffect } from "react"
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

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState(mockUsers)

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser")
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  // Login function
  const login = (email, password) => {
    const user = users.find((u) => u.email === email && u.password === password)

    if (user) {
      // Remove password from user object before storing
      const { password, ...userWithoutPassword } = user
      setCurrentUser(userWithoutPassword)
      localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
      toast.success(`Welcome back, ${user.name}!`)
      return true
    } else {
      toast.error("Invalid email or password")
      return false
    }
  }

  // Logout function
  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem("currentUser")
    toast.success("Logged out successfully")
  }

  // Register function (for admin to create parking owners)
  const registerParkingOwner = (newOwner) => {
    if (currentUser?.role !== "admin") {
      toast.error("Only admins can register parking owners")
      return false
    }

    const ownerExists = users.some((user) => user.email === newOwner.email)
    if (ownerExists) {
      toast.error("A user with this email already exists")
      return false
    }

    const owner = {
      id: `owner-${users.length + 1}`,
      ...newOwner,
      role: "owner",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newOwner.name}`,
      parkingLots: [],
    }

    setUsers([...users, owner])
    toast.success(`Parking owner ${newOwner.name} created successfully`)
    return true
  }

  // Update parking owner
  const updateParkingOwner = (ownerId, updatedData) => {
    if (currentUser?.role !== "admin") {
      toast.error("Only admins can update parking owners")
      return false
    }

    const updatedUsers = users.map((user) => {
      if (user.id === ownerId) {
        return { ...user, ...updatedData }
      }
      return user
    })

    setUsers(updatedUsers)
    toast.success("Parking owner updated successfully")
    return true
  }

  // Delete parking owner
  const deleteParkingOwner = (ownerId) => {
    if (currentUser?.role !== "admin") {
      toast.error("Only admins can delete parking owners")
      return false
    }

    const updatedUsers = users.filter((user) => user.id !== ownerId)
    setUsers(updatedUsers)
    toast.success("Parking owner deleted successfully")
    return true
  }

  // Add parking lot (for parking owners)
  const addParkingLot = (parkingLotData) => {
    if (currentUser?.role !== "owner") {
      toast.error("Only parking owners can add parking lots")
      return false
    }

    const newParkingLot = {
      id: `lot-${Date.now()}`,
      ...parkingLotData,
      earnings: 0,
    }

    const updatedUsers = users.map((user) => {
      if (user.id === currentUser.id) {
        const updatedUser = {
          ...user,
          parkingLots: [...(user.parkingLots || []), newParkingLot],
        }

        // Update current user state if this is the logged-in user
        if (currentUser.id === user.id) {
          const { password, ...userWithoutPassword } = updatedUser
          setCurrentUser(userWithoutPassword)
          localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
        }

        return updatedUser
      }
      return user
    })

    setUsers(updatedUsers)
    toast.success(`Parking lot ${parkingLotData.name} added successfully`)
    return true
  }

  // Update parking lot
  const updateParkingLot = (parkingLotId, updatedData) => {
    if (currentUser?.role !== "owner") {
      toast.error("Only parking owners can update parking lots")
      return false
    }

    const updatedUsers = users.map((user) => {
      if (user.id === currentUser.id) {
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
        if (currentUser.id === user.id) {
          const { password, ...userWithoutPassword } = updatedUser
          setCurrentUser(userWithoutPassword)
          localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))
        }

        return updatedUser
      }
      return user
    })

    setUsers(updatedUsers)
    toast.success("Parking lot updated successfully")
    return true
  }

  // Get all parking owners (for admin)
  const getAllParkingOwners = () => {
    if (currentUser?.role !== "admin") {
      return []
    }
    return users.filter((user) => user.role === "owner")
  }

  // Get all parking lots
  const getAllParkingLots = () => {
    return users.flatMap(u => u.parkingLots || [])
  }

  // Get parking lots for current owner
  const getMyParkingLots = () => {
    if (!currentUser) return []
    if (currentUser.role === "owner") {
      return users.find(u => u.id === currentUser.id)?.parkingLots || []
    }
    return []
  }

  const value = {
    currentUser,
    login,
    logout,
    registerParkingOwner,
    updateParkingOwner,
    deleteParkingOwner,
    addParkingLot,
    updateParkingLot,
    getAllParkingOwners,
    getAllParkingLots,
    getMyParkingLots,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
