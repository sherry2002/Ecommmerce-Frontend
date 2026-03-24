import { ArrowRight, CheckCircle, HandHeart } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {axiosReq} from "../lib/axios";
import Confetti from "react-confetti";

const PurchaseSuccessPage = () => {
	const [isProcessing, setIsProcessing] = useState(true);
	const { clearCart } = [];
	const [error, setError] = useState(null);

	useEffect(() => {
		const handleCheckoutSuccess = async (sessionId) => {
			try {
				await axios.post("/payments/checkout-success", {
					sessionId,
				});
				clearCart();
			} catch (error) {
				console.log(error);
			} finally {
				setIsProcessing(false);
			}
		};

		const sessionId = new URLSearchParams(window.location.search).get("session_id");
		if (sessionId) {
			handleCheckoutSuccess(sessionId);
		} else {
			setIsProcessing(false);
			setError("No session ID found in the URL");
		}
	}, [clearCart]);

	if (isProcessing) return "Processing...";

	if (error) return `Error: ${error}`;

	return (
		<div className="h-100 d-flex align-items-center justify-content-center px-4">
			<Confetti
				width={window.innerWidth}
				height={window.innerHeight}
				gravity={0.1}
				style={{ zIndex: 99 }}
				numberOfPieces={700}
				recycle={false}
			/>

			<div className="card w-100 max-w-md bg-dark text-white rounded-lg shadow-lg overflow-hidden z-10">
				<div className="card-body p-6">
					<div className="text-center">
						<CheckCircle className="text-success w-16 h-16 mb-4" />
					</div>
					<h1 className="h3 text-center text-success mb-2">Purchase Successful!</h1>
					<p className="text-center text-muted mb-2">
						Thank you for your order. We&apos;re processing it now.
					</p>
					<p className="text-success text-center text-sm mb-6">
						Check your email for order details and updates.
					</p>
					<div className="bg-dark p-4 rounded-lg mb-6">
						<div className="d-flex justify-content-between mb-2">
							<span className="text-sm text-muted">Order number</span>
							<span className="text-sm font-semibold text-success">#12345</span>
						</div>
						<div className="d-flex justify-content-between">
							<span className="text-sm text-muted">Estimated delivery</span>
							<span className="text-sm font-semibold text-success">3-5 business days</span>
						</div>
					</div>

					<div className="space-y-4">
						<button
							className="btn btn-success w-100 d-flex align-items-center justify-content-center"
						>
							<HandHeart className="me-2" size={18} />
							Thanks for trusting us!
						</button>
						<Link
							to={"/"}
							className="btn btn-dark w-100 d-flex align-items-center justify-content-center"
						>
							Continue Shopping
							<ArrowRight className="ms-2" size={18} />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PurchaseSuccessPage;
