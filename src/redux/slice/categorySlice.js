import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: {
    categoryPagination:[],
    category:[],
  },
}

export const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    setCategoryState: (state, action) => {
      state.value =  {
        ...state.value,
        categoryPagination: action.payload[0],
        category: action.payload[1],
      } 
    },
  },
})

// Action creators are generated for each case reducer function
export const { setCategoryState } = categorySlice.actions;

export default categorySlice.reducer