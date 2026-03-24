import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: {
    items: {},
    user: null,
    coupon: null,
	total: 0,
	subtotal: 0,
	isCouponApplied: false,
  }
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    getMyCoupon: async () => {
		try {
			const response = await axios.get("/coupons");
			set({ coupon: response.data });
		} catch (error) {
			console.error("Error fetching coupon:", error);
		}
	},
	applyCoupon: async (code) => {
		try {
			const response = await axios.post("/coupons/validate", { code });
			set({ coupon: response.data, isCouponApplied: true });
			get().calculateTotals();
			toast.success("Coupon applied successfully");
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to apply coupon");
		}
	},
	removeCoupon: () => {
		set({ coupon: null, isCouponApplied: false });
		get().calculateTotals();
		toast.success("Coupon removed");
	},

	clearCart: async () => {
		set({ cart: [], coupon: null, total: 0, subtotal: 0 });
	},
	addToCart: async (product) => {
		try {

			set((prevState) => {
				const existingItem = prevState.cart[product._id];
				const newCart = existingItem
					? prevState.cart.map((item) =>
							item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
					  )
					: [...prevState.cart, { ...product, quantity: 1 }];
				return { cart: newCart };
			});
			get().calculateTotals();
		} catch (error) {
			toast.error(error.response.data.message || "An error occurred");
		}
	},
	removeFromCart: async (productId) => {
 		set((prevState) => {
            const { [productId]: _, ...rest } =  prevState.cart;
            return {
               ...prevState,
               cart: rest,
            };
        });
		get().calculateTotals();
	},
	updateQuantity: async (productId, quantity) => {
		if (quantity === 0) {
			get().removeFromCart(productId);
			return;
		}
		set((prevState) => {
            const product =  prevState.cart[productId];
            if(product){
                return {
                   ...prevState,
                   cart: {
                    ...prevState.cart,
                     [productId]: {...product, quantity },
                   },
                };
            }else{
                return {
                   ...prevState,
                   cart: prevState.cart,
                };

            }
		});
		get().calculateTotals();
	},
	calculateTotals: () => {
		const { cart, coupon } = get();
		const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
		let total = subtotal;

		if (coupon) {
			const discount = subtotal * (coupon.discountPercentage / 100);
			total = subtotal - discount;
		}

		set({ subtotal, total });
	},
  },
})

// Action creators are generated for each case reducer function
export const { cart } = cartSlice.actions

export default cartSlice.reducer