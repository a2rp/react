// CartProvider.jsx - owns cart transitions and persists only the cart records.
import { useEffect, useMemo, useReducer } from "react";
import { CartContext } from "./cartContext";

const storageKey = "still-and-form-cart-v1";

const readSavedCart = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
};

const cartReducer = (cart, action) => {
    switch (action.type) {
        case "add": {
            const existing = cart.find((item) => item.id === action.product.id);

            if (existing) {
                return cart.map((item) =>
                    item.id === existing.id
                        ? { ...item, quantity: item.quantity + action.quantity }
                        : item,
                );
            }

            return [...cart, { ...action.product, quantity: action.quantity }];
        }
        case "setQuantity":
            return cart.map((item) =>
                item.id === action.id
                    ? { ...item, quantity: Math.max(1, action.quantity) }
                    : item,
            );
        case "remove":
            return cart.filter((item) => item.id !== action.id);
        case "clear":
            return [];
        default:
            return cart;
    }
};

export const CartProvider = ({ children }) => {
    const [items, dispatch] = useReducer(cartReducer, undefined, readSavedCart);

    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(items));
    }, [items]);

    const value = useMemo(
        () => ({
            items,
            count: items.reduce((total, item) => total + item.quantity, 0),
            subtotal: items.reduce(
                (total, item) => total + item.price * item.quantity,
                0,
            ),
            addItem: (product, quantity = 1) =>
                dispatch({ type: "add", product, quantity }),
            setQuantity: (id, quantity) =>
                dispatch({ type: "setQuantity", id, quantity }),
            removeItem: (id) => dispatch({ type: "remove", id }),
            clearCart: () => dispatch({ type: "clear" }),
        }),
        [items],
    );

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    );
};
