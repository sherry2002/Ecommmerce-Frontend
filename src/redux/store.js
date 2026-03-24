import { configureStore } from '@reduxjs/toolkit';
import themeSlice from './slice/themeSlice';
import { productsApi } from './services/productApi';
import { variationApi } from './services/variationApi';
import { userApi } from './services/userAPi';
import { colorApi } from './services/colorApi';
import { categoryApi } from './services/categoryApi';
import categorySlice from './slice/categorySlice';
import productSlice from './slice/productSlice';
import colorSlice from './slice/colorSlice';
import userSlice from './slice/userSlice';
import cartSlice from './slice/cartSlice';
import variationSlice from './slice/variationSlice';
import loadingSlice from './slice/loadingSlice';

const store = configureStore({
  reducer: {
    theme: themeSlice,
    product: productSlice,
    cart: cartSlice,
    variation: variationSlice,
    color: colorSlice,
    user: userSlice,
    category: categorySlice,
    loading: loadingSlice,
    [productsApi.reducerPath]: productsApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [variationApi.reducerPath]: variationApi.reducer,
    [colorApi.reducerPath]: colorApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat(
    userApi.middleware,
    productsApi.middleware,
    variationApi.middleware,
    colorApi.middleware,
    categoryApi.middleware,
  ),
})

export default store;