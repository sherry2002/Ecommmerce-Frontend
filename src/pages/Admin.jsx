import { BarChart, PlusCircle, ShoppingBasket, Shuffle, Palette } from "lucide-react";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import AnalyticsTab from "../component/AnalyticsTab";
import CreateProductForm from "../component/CreateProductForm";
import ProductsList from "../component/ProductList";
import Variations from "../component/Variations";
import Colors from "../component/Colors";
import Category from "../component/Category";

const tabs = [
	{ id: "create", label: "Create Product", icon: PlusCircle },
	{ id: "products", label: "Products", icon: ShoppingBasket },
    { id: "variations", label: "Variations", icon: Shuffle },
    { id: "colors", label: "Colors", icon: Palette },
	{ id: "category", label: "Category", icon: Palette },
	{ id: "analytics", label: "Analytics", icon: BarChart },
];

const AdminPage = () => {
	const [activeTab, setActiveTab] = useState("create");
	const fetchAllProducts = null;

	useEffect(() => {
		fetchAllProducts && fetchAllProducts();
	}, [fetchAllProducts]);

	return (
		<div className="min-vh-100 d-flex flex-column justify-content-center">
			<div className="container mt-5">
				<motion.h1
					className="text-center text-emerald-400 mb-4"
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					Admin Dashboard
				</motion.h1>

				<div className="d-flex justify-content-center mb-4">
					{tabs.map((tab) => (
						<button
							key={tab.id}
							onClick={() => setActiveTab(tab.id)}
							className={`btn ${activeTab === tab.id ? 'btn-success' : 'btn-dark'} mx-2`}
						>
							<tab.icon className="me-2" />
							{tab.label}
						</button>
					))}
				</div>

				{activeTab === "create" && <CreateProductForm />}
				{activeTab === "products" && <ProductsList />}
				{activeTab === "analytics" && <AnalyticsTab />}
                {activeTab === "variations" && <Variations />}
				{activeTab === "category" && <Category />}
				{activeTab === "colors" && <Colors />}
			</div>
		</div>
	);
};

export default AdminPage;
