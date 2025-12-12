import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation, route }) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart, placeOrder } = useCart();
  const restaurantName = route.params?.restaurantName || cart[0]?.restaurantName;

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('알림', '장바구니가 비어있습니다.');
      return;
    }

    Alert.alert(
      '주문 확인',
      `총 ${getTotalPrice().toLocaleString()}원을 결제하시겠습니까?`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '결제하기',
          onPress: () => {
            placeOrder(restaurantName);
            Alert.alert('주문 완료', '주문이 접수되었습니다!', [
              {
                text: '확인',
                onPress: () => {
                  navigation.navigate('Home');
                  navigation.navigate('Orders');
                },
              },
            ]);
          },
        },
      ]
    );
  };

  const handleRemoveItem = (itemId, selectedOption) => {
    Alert.alert('삭제 확인', '이 항목을 장바구니에서 삭제하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '삭제', onPress: () => removeFromCart(itemId, selectedOption), style: 'destructive' },
    ]);
  };

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={80} color="#8b99a8" />
        <Text style={styles.emptyText}>장바구니가 비어있습니다</Text>
        <TouchableOpacity
          style={styles.goBackButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.goBackButtonText}>메뉴 보러 가기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        {/* 레스토랑 정보 */}
        <View style={styles.restaurantInfo}>
          <Ionicons name="restaurant" size={24} color="#00d4ff" />
          <Text style={styles.restaurantName}>{restaurantName}</Text>
        </View>

        {/* 장바구니 아이템들 */}
        {cart.map((item, index) => (
          <View key={`${item.id}-${item.selectedOption}-${index}`} style={styles.cartItem}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              {item.selectedOption && (
                <Text style={styles.itemOption}>{item.selectedOption}</Text>
              )}
              <Text style={styles.itemPrice}>
                {item.price.toLocaleString()}원 × {item.quantity}
              </Text>
            </View>

            <View style={styles.itemControls}>
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, item.selectedOption, item.quantity - 1)}
                >
                  <Ionicons name="remove" size={16} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, item.selectedOption, item.quantity + 1)}
                >
                  <Ionicons name="add" size={16} color="#fff" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemoveItem(item.id, item.selectedOption)}
              >
                <Ionicons name="trash" size={20} color="#ff4757" />
              </TouchableOpacity>
            </View>

            <Text style={styles.itemTotal}>
              {(item.price * item.quantity).toLocaleString()}원
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* 하단 결제 바 */}
      <View style={styles.checkoutBar}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>총 결제금액</Text>
          <Text style={styles.totalPrice}>{getTotalPrice().toLocaleString()}원</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>결제하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1929',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  restaurantName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  cartItem: {
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  itemInfo: {
    marginBottom: 10,
  },
  itemName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  itemOption: {
    color: '#00d4ff',
    fontSize: 14,
    marginBottom: 4,
  },
  itemPrice: {
    color: '#8b99a8',
    fontSize: 14,
  },
  itemControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  quantityButton: {
    backgroundColor: '#00d4ff',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
  removeButton: {
    padding: 8,
  },
  itemTotal: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a2d44',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  totalLabel: {
    color: '#8b99a8',
    fontSize: 16,
  },
  totalPrice: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  checkoutButton: {
    backgroundColor: '#00d4ff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#0a1929',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#0a1929',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: '#8b99a8',
    fontSize: 18,
    marginTop: 20,
    marginBottom: 30,
  },
  goBackButton: {
    backgroundColor: '#00d4ff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  goBackButtonText: {
    color: '#0a1929',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

