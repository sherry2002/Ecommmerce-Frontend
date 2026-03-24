import { XCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const PurchaseCancelPage = () => {
	return (
		<div className="min-vh-100 d-flex align-items-center justify-content-center px-4">
			<div className="card max-w-md w-100 bg-dark text-white rounded-lg shadow-lg overflow-hidden">
				<div className="card-body p-6">
					<div className="text-center">
						<XCircle className="text-danger w-16 h-16 mb-4" />
					</div>
					<h1 className="h3 text-center text-danger mb-2">Purchase Cancelled</h1>
					<p className="text-center text-muted mb-6">
						Your order has been cancelled. No charges have been made.
					</p>
					<div className="bg-dark p-4 rounded-lg mb-6">
						<p className="text-sm text-muted text-center">
							If you encountered any issues during the checkout process, please don't hesitate to contact our support team.
						</p>
					</div>
					<div className="d-grid gap-4">
						<Link
							to={"/"}
							className="btn btn-secondary d-flex align-items-center justify-content-center"
						>
							<ArrowLeft className="me-2" size={18} />
							Return to Shop
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PurchaseCancelPage;
