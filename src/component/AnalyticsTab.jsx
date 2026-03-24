import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import {axiosReq} from "../lib/axios";
import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const AnalyticsTab = () => {
	const [analyticsData, setAnalyticsData] = useState({
		users: 0,
		products: 0,
		totalSales: 0,
		totalRevenue: 0,
	});
	const [isLoading, setIsLoading] = useState(true);
	const [dailySalesData, setDailySalesData] = useState([]);

	useEffect(() => {
		const fetchAnalyticsData = async () => {
			try {
				const response = await axios.get("/analytics");
				setAnalyticsData(response.data.analyticsData);
				setDailySalesData(response.data.dailySalesData);
			} catch (error) {
				console.error("Error fetching analytics data:", error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchAnalyticsData();
	}, []);

	if (isLoading) {
		return <div className="text-center my-4">Loading...</div>;
	}

	return (
		<div className="container">
			<div className="row g-4 mb-4">
				<div className="col-12 col-sm-6 col-lg-3">
					<AnalyticsCard
						title="Total Users"
						value={analyticsData.users.toLocaleString()}
						icon={Users}
						color="bg-primary"
					/>
				</div>
				<div className="col-12 col-sm-6 col-lg-3">
					<AnalyticsCard
						title="Total Products"
						value={analyticsData.products.toLocaleString()}
						icon={Package}
						color="bg-success"
					/>
				</div>
				<div className="col-12 col-sm-6 col-lg-3">
					<AnalyticsCard
						title="Total Sales"
						value={analyticsData.totalSales.toLocaleString()}
						icon={ShoppingCart}
						color="bg-info"
					/>
				</div>
				<div className="col-12 col-sm-6 col-lg-3">
					<AnalyticsCard
						title="Total Revenue"
						value={`$${analyticsData.totalRevenue.toLocaleString()}`}
						icon={DollarSign}
						color="bg-warning"
					/>
				</div>
			</div>
			<motion.div
				className="card p-4 shadow"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.25 }}
			>
				<h5 className="card-title">Daily Sales Overview</h5>
				<div className="mt-3">
					<ResponsiveContainer width="100%" height={400}>
						<LineChart data={dailySalesData}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis yAxisId="left" />
							<YAxis yAxisId="right" orientation="right" />
							<Tooltip />
							<Legend />
							<Line
								yAxisId="left"
								type="monotone"
								dataKey="sales"
								stroke="#0d6efd"
								activeDot={{ r: 8 }}
								name="Sales"
							/>
							<Line
								yAxisId="right"
								type="monotone"
								dataKey="revenue"
								stroke="#198754"
								activeDot={{ r: 8 }}
								name="Revenue"
							/>
						</LineChart>
					</ResponsiveContainer>
				</div>
			</motion.div>
		</div>
	);
};
export default AnalyticsTab;

const AnalyticsCard = ({ title, value, icon: Icon, color }) => (
	<motion.div
		className={`card text-white ${color} shadow h-100`}
		initial={{ opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.5 }}
	>
		<div className="card-body d-flex align-items-center">
			<div>
				<p className="card-title mb-1">{title}</p>
				<h3 className="card-text">{value}</h3>
			</div>
			<div className="ms-auto text-white-50">
				<Icon className="h1" />
			</div>
		</div>
	</motion.div>
);
