import { createSlice } from "@reduxjs/toolkit"

// Initial parking data
const initialState = {
  available: 45,
  total: 120,
  aiAccuracy: 98.5,
  cameras: [
    { id: "Entry Gate", location: "Main Entrance", status: "Online", uptime: "99.8%" },
    { id: "Exit Gate", location: "Main Exit", status: "Online", uptime: "99.5%" },
    { id: "Parking Area A", location: "Section A", status: "Online", uptime: "98.7%" },
    { id: "Parking Area B", location: "Section B", status: "Online", uptime: "99.2%" },
  ],
  sections: [
    { id: "A", name: "Section A", total: 60, available: 22 },
    { id: "B", name: "Section B", total: 60, available: 23 },
  ],
  loading: false,
  error: null,
}

export const parkingSlice = createSlice({
  name: "parking",
  initialState,
  reducers: {
    updateParkingAvailability: (state, action) => {
      state.available = action.payload.available
      if (action.payload.sections) {
        state.sections = action.payload.sections
      }
    },
    updateAIAccuracy: (state, action) => {
      state.aiAccuracy = action.payload
    },
    updateCameraStatus: (state, action) => {
      const { cameraId, status, uptime } = action.payload
      state.cameras = state.cameras.map((camera) => {
        if (camera.id === cameraId) {
          return { ...camera, status, uptime }
        }
        return camera
      })
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { updateParkingAvailability, updateAIAccuracy, updateCameraStatus, setLoading, setError } =
  parkingSlice.actions

// Selectors
export const selectParkingData = (state) => state.parking
export const selectParkingAvailability = (state) => ({
  available: state.parking.available,
  total: state.parking.total,
  percentage: Math.round((state.parking.available / state.parking.total) * 100),
})
export const selectAIAccuracy = (state) => state.parking.aiAccuracy
export const selectCameras = (state) => state.parking.cameras
export const selectSections = (state) => state.parking.sections
export const selectParkingLoading = (state) => state.parking.loading
export const selectParkingError = (state) => state.parking.error

export default parkingSlice.reducer
