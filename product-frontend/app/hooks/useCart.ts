'use client';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../lib/store';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../../lib/slices/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);

  const addItemToCart = (product: {
    productId: number;
    name: string;
    price: number;
    image?: string;
    stock: number;
  }) => {
    dispatch(addToCart(product));
  };

  const removeItemFromCart = (productId: number) => {
    dispatch(removeFromCart(productId));
  };

  const updateItemQuantity = (productId: number, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const clearCartItems = () => {
    dispatch(clearCart());
  };

  const getItemQuantity = (productId: number) => {
    const item = cart.items.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  return {
    items: cart.items,
    totalAmount: cart.totalAmount,
    totalQuantity: cart.totalQuantity,
    addItemToCart,
    removeItemFromCart,
    updateItemQuantity,
    clearCartItems,
    getItemQuantity,
    isEmpty: cart.items.length === 0,
  };
};