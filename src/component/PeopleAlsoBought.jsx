import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import {axiosReq} from "../lib/axios";
import {toast} from "react-toastify";
import LoadingSpinner from "./LoadingSpinner";

const PeopleAlsoBought = () => {
	const [recommendations, setRecommendations] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchRecommendations = async () => {
			try {
				const res = await axios.get("/products/recommendations");
				setRecommendations(res.data);
			} catch (error) {
				toast.error(error.response?.data?.message || "An error occurred while fetching recommendations");
			} finally {
				setIsLoading(false);
			}
		};

		fetchRecommendations();
	}, []);

	if (isLoading) return <LoadingSpinner />;

	return (
		<div className="mt-4">
			<h3 className="h3 text-success">People also bought</h3>
			<div className="mt-4 row g-4">
				{recommendations.map((product) => (
					<div key={product._id} className="col-12 col-sm-6 col-lg-4">
						<ProductCard product={product} />
					</div>
				))}
			</div>
		</div>
	);
};

export default PeopleAlsoBought;
