import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../component/ProductCard";

const CategoryPage = () => {
  const { category } = useParams();
  const products = []

  return (
    <div className="min-vh-100">
      <div className="container py-5">
        <motion.h1
          className="text-center display-4 fw-bold text-success mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </motion.h1>

        <motion.div
          className="row g-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {products?.length === 0 && (
            <h2 className="text-center text-secondary col-12">
              No products found
            </h2>
          )}

          {products?.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product._id}>
              <ProductCard product={product} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CategoryPage;
