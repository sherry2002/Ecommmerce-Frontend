import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: {
    variationPagination:[],
    variations:[],
  },
}

export const variationSlice = createSlice({
  name: 'variation',
  initialState,
  reducers: {
    setVariationState: (state, action) => {
      state.value =  {
        ...state.value,
        variationPagination: action.payload[0],
        variations: action.payload[1],
      } 
    },
  },
})

// Action creators are generated for each case reducer function
export const { setVariationState } = variationSlice.actions;

export default variationSlice.reducer