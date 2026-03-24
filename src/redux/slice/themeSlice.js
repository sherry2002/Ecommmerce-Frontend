import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: "dark-theme",
}

export const themeSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    toggle: (state) => {
      state.value =  state.value === "dark-theme" ? "light-theme" : "dark-theme" 
    },
  },
})

// Action creators are generated for each case reducer function
export const { toggle } = themeSlice.actions

export default themeSlice.reducer