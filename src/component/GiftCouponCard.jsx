import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";

const GiftCouponCard = () => {
	const [userInputCode, setUserInputCode] = useState("");
	const { coupon, isCouponApplied, applyCoupon, getMyCoupon, removeCoupon } = 0;

	useEffect(() => {
		getMyCoupon();
	}, [getMyCoupon]);

	useEffect(() => {
		if (coupon) setUserInputCode(coupon.code);
	}, [coupon]);

	const handleApplyCoupon = () => {
		if (!userInputCode) return;
		applyCoupon(userInputCode);
	};

	const handleRemoveCoupon = async () => {
		// await removeCoupon();
		setUserInputCode("");
	};

	return (
		<motion.div
			className="p-4 border rounded shadow-sm bg-dark text-light"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5, delay: 0.2 }}
		>
			<div className="mb-3">
				<label htmlFor="voucher" className="form-label">
					Do you have a voucher or gift card?
				</label>
				<input
					type="text"
					id="voucher"
					className="form-control bg-secondary text-light border-secondary"
					placeholder="Enter code here"
					value={userInputCode}
					onChange={(e) => setUserInputCode(e.target.value)}
					required
				/>
			</div>

			<motion.button
				type="button"
				className="btn btn-success w-100 mb-3"
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				onClick={handleApplyCoupon}
			>
				Apply Code
			</motion.button>

			{isCouponApplied && coupon && (
				<div className="mt-4">
					<h3 className="h5">Applied Coupon</h3>
					<p className="small text-muted">
						{coupon.code} - {coupon.discountPercentage}% off
					</p>
					<motion.button
						type="button"
						className="btn btn-danger w-100 mt-2"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						onClick={handleRemoveCoupon}
					>
						Remove Coupon
					</motion.button>
				</div>
			)}

			{coupon && (
				<div className="mt-4">
					<h3 className="h5">Your Available Coupon:</h3>
					<p className="small text-muted">
						{coupon.code} - {coupon.discountPercentage}% off
					</p>
				</div>
			)}
		</motion.div>
	);
};

export default GiftCouponCard;
