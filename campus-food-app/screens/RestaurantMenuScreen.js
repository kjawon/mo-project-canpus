import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { menuData } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function RestaurantMenuScreen({ route, navigation }) {
  const { restaurantName, restaurantType } = route.params;
  const { addToCart, getTotalItems } = useCart();
  const { width } = useWindowDimensions();
  const isWeb = width > 768;

  const [selectedItem, setSelectedItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [activeCategory, setActiveCategory] = useState('korean');

  const getMenuItems = () => {
    if (restaurantType === 'studentUnion') {
      return menuData.studentUnion[activeCategory] || [];
    }
    return menuData[restaurantType] || [];
  };

  const openItemModal = (item) => {
    setSelectedItem(item);
    setQuantity(1);
    if (item.options && item.options.length > 0) {
      setSelectedOption(item.options[0]);
    } else {
      setSelectedOption(null);
    }
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedItem(null);
    setQuantity(1);
    setSelectedOption(null);
  };

  const handleAddToCart = () => {
    if (selectedItem.options && selectedItem.options.length > 0 && !selectedOption) {
      Alert.alert('알림', '옵션을 선택해주세요.');
      return;
    }

    const cartItem = {
      ...selectedItem,
      restaurantName,
      quantity,
      selectedOption,
    };

    addToCart(cartItem);
    Alert.alert('성공', '장바구니에 추가되었습니다!');
    closeModal();
  };

  const increaseQuantity = () => setQuantity(q => q + 1);
  const decreaseQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const menuItems = getMenuItems();
  const categories = restaurantType === 'studentUnion'
    ? [
        { key: 'korean', name: '한식' },
        { key: 'western', name: '양식' },
        { key: 'pizza', name: '피자' },
      ]
    : [];

  return (
    <View style={styles.container}>
      {/* 장바구니 버튼 */}
      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => navigation.navigate('Cart')}
      >
        <Ionicons name="cart" size={24} color="#fff" />
        {getTotalItems() > 0 && (
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{getTotalItems()}</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* 카테고리 탭 (학생회관만) */}
      {categories.length > 0 && (
        <View style={styles.categoryContainer}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.key}
              style={[
                styles.categoryTab,
                activeCategory === cat.key && styles.categoryTabActive,
              ]}
              onPress={() => setActiveCategory(cat.key)}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat.key && styles.categoryTextActive,
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* 메뉴 목록 */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.menuList}>
        {menuItems.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => openItemModal(item)}
          >
            <View style={styles.menuItemContent}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              {item.category && (
                <Text style={styles.menuItemCategory}>{item.category}</Text>
              )}
              <Text style={styles.menuItemPrice}>{item.price.toLocaleString()}원</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#8b99a8" />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 주문 모달 */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, isWeb && { maxWidth: 500 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedItem?.name}</Text>
              <TouchableOpacity onPress={closeModal}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.modalPrice}>
                {selectedItem?.price.toLocaleString()}원
              </Text>

              {/* 옵션 선택 (아이스/핫) */}
              {selectedItem?.options && selectedItem.options.length > 0 && (
                <View style={styles.optionsContainer}>
                  <Text style={styles.optionsTitle}>옵션</Text>
                  <View style={styles.optionsButtons}>
                    {selectedItem.options.map(option => (
                      <TouchableOpacity
                        key={option}
                        style={[
                          styles.optionButton,
                          selectedOption === option && styles.optionButtonActive,
                        ]}
                        onPress={() => setSelectedOption(option)}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            selectedOption === option && styles.optionTextActive,
                          ]}
                        >
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {/* 수량 선택 */}
              <View style={styles.quantityContainer}>
                <Text style={styles.quantityTitle}>수량</Text>
                <View style={styles.quantityControls}>
                  <TouchableOpacity style={styles.quantityButton} onPress={decreaseQuantity}>
                    <Ionicons name="remove" size={20} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{quantity}</Text>
                  <TouchableOpacity style={styles.quantityButton} onPress={increaseQuantity}>
                    <Ionicons name="add" size={20} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* 총 가격 */}
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>총 금액</Text>
                <Text style={styles.totalPrice}>
                  {((selectedItem?.price || 0) * quantity).toLocaleString()}원
                </Text>
              </View>

              {/* 장바구니 담기 버튼 */}
              <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
                <Text style={styles.addButtonText}>장바구니 담기</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1929',
  },
  cartButton: {
    position: 'absolute',
    top: 10,
    right: 20,
    backgroundColor: '#00d4ff',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff4757',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  categoryContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#0d2137',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  categoryTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 5,
    backgroundColor: '#1a2d44',
  },
  categoryTabActive: {
    backgroundColor: '#00d4ff',
  },
  categoryText: {
    color: '#8b99a8',
    fontSize: 16,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  menuList: {
    padding: 20,
    paddingTop: 70,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a2d44',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  menuItemCategory: {
    color: '#8b99a8',
    fontSize: 14,
    marginBottom: 8,
  },
  menuItemPrice: {
    color: '#00d4ff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1a2d44',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: '100%',
    alignSelf: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  modalBody: {
    padding: 20,
  },
  modalPrice: {
    color: '#00d4ff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  optionsContainer: {
    marginBottom: 20,
  },
  optionsTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  optionsButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  optionButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#0a1929',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonActive: {
    backgroundColor: '#00d4ff20',
    borderColor: '#00d4ff',
  },
  optionText: {
    color: '#8b99a8',
    fontSize: 16,
    fontWeight: '600',
  },
  optionTextActive: {
    color: '#00d4ff',
  },
  quantityContainer: {
    marginBottom: 20,
  },
  quantityTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  quantityButton: {
    backgroundColor: '#00d4ff',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    minWidth: 40,
    textAlign: 'center',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#0a1929',
    borderRadius: 8,
  },
  totalLabel: {
    color: '#8b99a8',
    fontSize: 16,
  },
  totalPrice: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#00d4ff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#0a1929',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
