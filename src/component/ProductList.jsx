import React from "react";
import { motion } from "framer-motion";
import { Trash, Star } from "lucide-react";
import { useSelector, useDispatch } from 'react-redux';

const ProductsList = () => {
	const products = useSelector((state) => state.product.value);
	const deleteProduct = () =>{

	}

	return (
		<motion.div
			className="container shadow-lg rounded-lg p-3"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8 }}
		>
			<table className="table table-striped table-hover align-middle">
				<thead className="table">
					<tr>
						<th scope="col">Product</th>
						<th scope="col">Price</th>
						<th scope="col">Category</th>
						<th scope="col">Featured</th>
						<th scope="col">Actions</th>
					</tr>
				</thead>
				<tbody>
					{products?.productPagination && products.productPagination?.data.map((product) => (
						<tr key={product._id}>
							<td>
								{product.name}
							</td>
							<td>${Number(product.price).toFixed(2)}</td>
							<td>{product.category_name}</td>
							<td>
								<button
									onClick={() => toggleFeaturedProduct(product._id)}
									className={`btn btn-sm`}
								>
									<Star fill={product.isFeatured ? "var(--star-fill)" : 'none'} className="h-5 w-5" />
								</button>
							</td>
							<td>
								<button
									onClick={() => deleteProduct(product._id)}
									className="btn btn-sm btn-outline-danger"
								>
									<Trash className="h-5 w-5" />
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</motion.div>
	);
};

export default ProductsList;
