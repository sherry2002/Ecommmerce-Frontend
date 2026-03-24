import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: {
    colorPagination:[],
    colors:[],
  },
}

export const colorSlice = createSlice({
  name: 'color',
  initialState,
  reducers: {
    setColorState: (state, action) => {
      state.value =  {
        ...state.value,
        colorPagination: action.payload[0],
        colors: action.payload[1],
      } 
    },
  },
})

// Action creators are generated for each case reducer function
export const { setColorState } = colorSlice.actions;

export default colorSlice.reducer