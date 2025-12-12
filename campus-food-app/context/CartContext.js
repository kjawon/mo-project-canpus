import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(
        cartItem => cartItem.id === item.id && cartItem.selectedOption === item.selectedOption
      );

      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id && cartItem.selectedOption === item.selectedOption
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem
        );
      }

      return [...prevCart, item];
    });
  };

  const removeFromCart = (itemId, selectedOption) => {
    setCart(prevCart =>
      prevCart.filter(item => !(item.id === itemId && item.selectedOption === selectedOption))
    );
  };

  const updateQuantity = (itemId, selectedOption, quantity) => {
    if (quantity === 0) {
      removeFromCart(itemId, selectedOption);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId && item.selectedOption === selectedOption
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const placeOrder = async (restaurantName) => {
    const orderData = {
      restaurantName: restaurantName,
      items: cart,
      totalPrice: getTotalPrice(),
    };

    console.log('=== 주문 시작 ===');
    console.log('주문 데이터:', JSON.stringify(orderData, null, 2));

    try {
      const response = await fetch('http://localhost:3001/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      console.log('응답 상태:', response.status);
      console.log('응답 헤더:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('서버 응답 에러:', errorText);
        throw new Error(`서버 오류 (${response.status}): ${errorText}`);
      }

      const newOrder = await response.json();
      console.log('✅ 주문 성공!', newOrder);
      
      clearCart();
      return newOrder;
    } catch (error) {
      console.error('❌ 주문 실패:', error);
      console.error('에러 상세:', error.message);
      throw error;
    }
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
        getTotalItems,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

