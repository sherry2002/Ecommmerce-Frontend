import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import CartItem from "../component/CartItems";
import PeopleAlsoBought from "../component/PeopleAlsoBought";
import OrderSummary from "../component/OrderSummary";
import GiftCouponCard from "../component/GiftCouponCard";

const CartPage = () => {
  const cart = [];

  return (
    <div className="py-4 py-md-5">
      <div className="container">
        <div className="row g-5">
          <motion.div
            className="col-lg-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {cart.length === 0 ? (
              <EmptyCartUI />
            ) : (
              <div className="d-flex flex-column gap-4">
                {cart.map((item) => (
                  <CartItem key={item._id} item={item} />
                ))}
              </div>
            )}
            {cart.length > 0 && <PeopleAlsoBought />}
          </motion.div>

          {cart.length > 0 && (
            <motion.div
              className="col-lg-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <OrderSummary />
              <GiftCouponCard />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
export default CartPage;

const EmptyCartUI = () => (
  <motion.div
    className="d-flex flex-column align-items-center justify-content-center text-center py-5"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <ShoppingCart className="text-secondary mb-3" size={96} />
    <h3 className="fs-3 fw-semibold">Your cart is empty</h3>
    <p className="text-muted">
      Looks like you haven't added anything to your cart yet.
    </p>
    <Link
      className="btn btn-success mt-3"
      to="/"
    >
      Start Shopping
    </Link>
  </motion.div>
);
