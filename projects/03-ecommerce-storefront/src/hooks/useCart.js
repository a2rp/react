// useCart.js - reads shared cart values and actions from the nearest provider.
import { useContext } from "react";
import { CartContext } from "../context/cartContext";
const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used inside CartProvider.");
    return context;
};
export default useCart;
