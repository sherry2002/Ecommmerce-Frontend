import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import {axiosReq} from "../lib/axios";

const stripePromise = loadStripe(
	"pk_test_51KZYccCoOZF2UhtOwdXQl3vcizup20zqKqT9hVUIsVzsdBrhqbUI2fE0ZdEVLdZfeHjeyFXtqaNsyCJCmZWnjNZa00PzMAjlcL"
);

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart } = 0;

	const savings = subtotal - total;
	const formattedSubtotal = subtotal.toFixed(2);
	const formattedTotal = total.toFixed(2);
	const formattedSavings = savings.toFixed(2);

	const handlePayment = async () => {
		const stripe = await stripePromise;
		const res = await axios.post("/payments/create-checkout-session", {
			products: cart,
			couponCode: coupon ? coupon.code : null,
		});

		const session = res.data;
		const result = await stripe.redirectToCheckout({
			sessionId: session.id,
		});

		if (result.error) {
			console.error("Error:", result.error);
		}
	};

	return (
		<motion.div
			className="rounded border border-secondary bg-dark p-4 shadow-sm"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<p className="h5 text-success">Order summary</p>

			<div className="mt-3">
				<div className="mb-3">
					<dl className="d-flex justify-content-between">
						<dt className="text-secondary">Original price</dt>
						<dd className="fw-medium text-light">${formattedSubtotal}</dd>
					</dl>

					{savings > 0 && (
						<dl className="d-flex justify-content-between">
							<dt className="text-secondary">Savings</dt>
							<dd className="fw-medium text-success">-${formattedSavings}</dd>
						</dl>
					)}

					{coupon && isCouponApplied && (
						<dl className="d-flex justify-content-between">
							<dt className="text-secondary">Coupon ({coupon.code})</dt>
							<dd className="fw-medium text-success">-{coupon.discountPercentage}%</dd>
						</dl>
					)}

					<dl className="d-flex justify-content-between border-top pt-3">
						<dt className="fw-bold text-light">Total</dt>
						<dd className="fw-bold text-success">${formattedTotal}</dd>
					</dl>
				</div>

				<motion.button
					className="btn btn-success w-100"
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					onClick={handlePayment}
				>
					Proceed to Checkout
				</motion.button>

				<div className="d-flex justify-content-center align-items-center gap-2 mt-3">
					<span className="text-secondary">or</span>
					<Link
						to="/"
						className="text-success text-decoration-underline d-inline-flex align-items-center"
					>
						Continue Shopping
						<MoveRight size={16} />
					</Link>
				</div>
			</div>
		</motion.div>
	);
};

export default OrderSummary;
