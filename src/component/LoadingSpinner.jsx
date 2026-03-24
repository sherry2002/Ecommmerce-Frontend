import React from 'react';
const LoadingSpinner = () => {
	return (
		<div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark">
			<div className="position-relative">
				<div
					className="border border-secondary rounded-circle"
					style={{
						width: "5rem",
						height: "5rem",
						borderWidth: "0.25rem",
					}}
				></div>
				<div
					className="border border-top border-success rounded-circle position-absolute start-0 top-0 spinner-border"
					style={{
						width: "5rem",
						height: "5rem",
						borderWidth: "0.25rem",
					}}
				></div>
				<span className="visually-hidden">Loading</span>
			</div>
		</div>
	);
};

export default LoadingSpinner;
