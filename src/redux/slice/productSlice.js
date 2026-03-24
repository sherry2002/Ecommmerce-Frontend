import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: {
    productPagination:[],
    products:[],
    productByCategory: {},
  },
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProductState: (state, action) => {
      state.value =  {
        ...state.value,
        productPagination: action.payload[0],
        products: action.payload[1],
      } 
    },
    setProductsByCategory: (state, action) => {
      state.value =  {
        ...state.value,
        productByCategory: action.payload,
      } 
    },
  },
})

// Action creators are generated for each case reducer function
export const { setProductState, setProductsByCategory } = productSlice.actions;

export default productSlice.reducer