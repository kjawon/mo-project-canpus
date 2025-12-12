import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  useWindowDimensions,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { menuData } from '../data/menuData';
import { useCart } from '../context/CartContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isWeb = width > 768;
  const maxWidth = isWeb ? 1200 : width;
  const containerPadding = isWeb ? 40 : 20;

  const { addToCart, cart, removeFromCart, updateQuantity, getTotalPrice, getTotalItems, clearCart, placeOrder } = useCart();

  const [featuredEvent, setFeaturedEvent] = useState(null);

  // 진행중인 이벤트 가져오기
  useEffect(() => {
    const fetchFeaturedEvent = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/events/featured/main');
        if (response.ok) {
          const data = await response.json();
          setFeaturedEvent(data);
        }
      } catch (error) {
        console.error('이벤트 가져오기 실패:', error);
      }
    };

    fetchFeaturedEvent();
  }, []);

  // 모달 상태
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [cartModalVisible, setCartModalVisible] = useState(false);
  const [itemModalVisible, setItemModalVisible] = useState(false);
  const [facultyModalVisible, setFacultyModalVisible] = useState(false);
  const [eventDetailModalVisible, setEventDetailModalVisible] = useState(false);

  // 선택된 데이터
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [selectedRestaurantType, setSelectedRestaurantType] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('korean');
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);

  // 식당 메뉴 열기
  const openRestaurantMenu = (name, type) => {
    setSelectedRestaurant(name);
    setSelectedRestaurantType(type);
    setSelectedCategory('korean');
    setMenuModalVisible(true);
  };

  // 교직원 식당 열기
  const openFacultyMenu = () => {
    setFacultyModalVisible(true);
  };

  // 아이템 선택
  const openItemModal = (item) => {
    setSelectedItem(item);
    setQuantity(1);
    if (item.options && item.options.length > 0) {
      setSelectedOption(item.options[0]);
    } else {
      setSelectedOption(null);
    }
    setItemModalVisible(true);
  };

  // 장바구니에 추가
  const handleAddToCart = () => {
    if (selectedItem.options && selectedItem.options.length > 0 && !selectedOption) {
      Alert.alert('알림', '옵션을 선택해주세요.');
      return;
    }

    const cartItem = {
      id: selectedItem.id,
      name: selectedItem.name,
      price: selectedItem.price,
      category: selectedItem.category,
      restaurantName: selectedRestaurant,
      quantity,
      selectedOption,
    };

    console.log('장바구니 추가:', cartItem);
    addToCart(cartItem);
    Alert.alert('성공', '장바구니에 추가되었습니다!');
    setItemModalVisible(false);
  };

  // 결제하기
  const handleCheckout = async () => {
    console.log('💰 결제하기 버튼 클릭됨!');
    
    if (cart.length === 0) {
      alert('장바구니가 비어있습니다.');
      return;
    }

    const restaurantName = cart[0]?.restaurantName || '식당';
    console.log('식당:', restaurantName);
    console.log('총 금액:', getTotalPrice());
    
    const confirmed = window.confirm(
      `${restaurantName}\n총 ${getTotalPrice().toLocaleString()}원을 결제하시겠습니까?`
    );
    
    if (!confirmed) {
      console.log('주문 취소됨');
      return;
    }

    console.log('주문 진행 중...');
    
    try {
      const order = await placeOrder(restaurantName);
      console.log('주문 성공!', order);
      
      setCartModalVisible(false);
      
      alert(`주문 완료! 🎉\n\n주문번호: ${order.id.substring(0, 8)}\n주문이 접수되었습니다!\n\n주문 탭에서 확인하세요.`);
    } catch (error) {
      console.error('주문 실패:', error);
      alert(`주문 실패 ❌\n\n${error.message}\n\n백엔드 서버가 실행중인지 확인하세요.`);
    }
  };

  // 메뉴 가져오기
  const getMenuItems = () => {
    if (selectedRestaurantType === 'studentUnion') {
      return menuData.studentUnion[selectedCategory] || [];
    }
    return menuData[selectedRestaurantType] || [];
  };

  const menuItems = getMenuItems();
  const categories =
    selectedRestaurantType === 'studentUnion'
      ? [
          { key: 'korean', name: '한식' },
          { key: 'western', name: '양식' },
          { key: 'pizza', name: '피자' },
        ]
      : [];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.contentContainer,
        {
          paddingHorizontal: containerPadding,
          maxWidth: maxWidth,
          alignSelf: 'center',
          width: '100%',
        },
      ]}
    >
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👋</Text>
          </View>
          <View>
            <Text style={styles.greeting}>반가워요,</Text>
            <Text style={styles.userName}>김지민 학생</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.bellIcon}
          onPress={() => setCartModalVisible(true)}
        >
          <Ionicons name="cart" size={24} color="#fff" />
          {getTotalItems() > 0 && (
            <View style={styles.bellBadge}>
              <Text style={styles.bellBadgeText}>{getTotalItems()}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* 지금 뜨는 소식 */}
      {featuredEvent && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>지금 뜨는 소식</Text>
          <TouchableOpacity 
            style={styles.featuredCard}
            onPress={() => setEventDetailModalVisible(true)}
          >
            {featuredEvent.discountRate > 0 && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{featuredEvent.discountRate}% 할인</Text>
              </View>
            )}
            <View style={styles.featuredIcon}>
              <Text style={styles.featuredEmoji}>{featuredEvent.image}</Text>
            </View>
            <View style={styles.featuredGradient}>
              <View style={styles.featuredContent}>
                <Text style={styles.featuredTitle}>{featuredEvent.title}</Text>
                <Text style={styles.featuredSubtitle}>
                  {featuredEvent.organization} • {featuredEvent.location}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* 바로가기 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>바로가기</Text>
        <View style={styles.shortcutsGrid}>
          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={() => openRestaurantMenu('코나킹', 'konaking')}
          >
            <View style={[styles.shortcutIcon, { backgroundColor: '#ff6b6b' }]}>
              <Ionicons name="cafe" size={28} color="#fff" />
            </View>
            <Text style={styles.shortcutTitle}>코나킹</Text>
            <Text style={styles.shortcutSubtitle}>카페</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={() => openRestaurantMenu('학생회관', 'studentUnion')}
          >
            <View style={[styles.shortcutIcon, { backgroundColor: '#8b4513' }]}>
              <Ionicons name="restaurant" size={28} color="#fff" />
            </View>
            <Text style={styles.shortcutTitle}>학생회관</Text>
            <Text style={styles.shortcutSubtitle}>한식·양식·피자</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={() => openRestaurantMenu('오렌지식당', 'orange')}
          >
            <View style={[styles.shortcutIcon, { backgroundColor: '#ff8c42' }]}>
              <Ionicons name="pizza" size={28} color="#fff" />
            </View>
            <Text style={styles.shortcutTitle}>오렌지식당</Text>
            <Text style={styles.shortcutSubtitle}>한식</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shortcutCard}
            onPress={openFacultyMenu}
          >
            <View style={[styles.shortcutIcon, { backgroundColor: '#3b82f6' }]}>
              <Ionicons name="business" size={28} color="#fff" />
            </View>
            <Text style={styles.shortcutTitle}>교직원식당</Text>
            <Text style={styles.shortcutSubtitle}>오늘의 메뉴</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 실시간 현황 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>실시간 현황</Text>
        <View style={styles.statusCard}>
          <View style={styles.statusItem}>
            <Ionicons name="people" size={20} color="#00d4ff" />
            <Text style={styles.statusLabel}>학생회관 대기</Text>
            <Text style={styles.statusValue}>12명</Text>
          </View>
          <View style={styles.statusDivider} />
          <View style={styles.statusItem}>
            <Ionicons name="people" size={20} color="#00d4ff" />
            <Text style={styles.statusLabel}>오렌지식당 대기</Text>
            <Text style={styles.statusValue}>8명</Text>
          </View>
        </View>
      </View>

      {/* 메뉴 모달 */}
      <Modal
        visible={menuModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setMenuModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* 모달 헤더 */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedRestaurant}</Text>
              <TouchableOpacity onPress={() => setMenuModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* 카테고리 탭 */}
            {categories.length > 0 && (
              <View style={styles.categoryContainer}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.key}
                    style={[
                      styles.categoryTab,
                      selectedCategory === cat.key && styles.categoryTabActive,
                    ]}
                    onPress={() => setSelectedCategory(cat.key)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selectedCategory === cat.key && styles.categoryTextActive,
                      ]}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* 메뉴 리스트 */}
            <ScrollView style={styles.menuList}>
              {menuItems.map((item) => (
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
                    <Text style={styles.menuItemPrice}>
                      {item.price.toLocaleString()}원
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#8b99a8" />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* 아이템 상세 모달 */}
      <Modal
        visible={itemModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setItemModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.itemModalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedItem?.name}</Text>
              <TouchableOpacity onPress={() => setItemModalVisible(false)}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.itemModalBody}>
              <Text style={styles.itemModalPrice}>
                {selectedItem?.price.toLocaleString()}원
              </Text>

              {/* 옵션 선택 */}
              {selectedItem?.options && selectedItem.options.length > 0 && (
                <View style={styles.optionsContainer}>
                  <Text style={styles.optionsTitle}>옵션</Text>
                  <View style={styles.optionsButtons}>
                    {selectedItem.options.map((option) => (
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
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                  >
                    <Ionicons name="remove" size={20} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => setQuantity((q) => q + 1)}
                  >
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

              <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
                <Text style={styles.addButtonText}>장바구니 담기</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 장바구니 모달 */}
      <Modal
        visible={cartModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setCartModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>장바구니</Text>
              <TouchableOpacity onPress={() => setCartModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            {cart.length === 0 ? (
              <View style={styles.emptyCart}>
                <Ionicons name="cart-outline" size={80} color="#8b99a8" />
                <Text style={styles.emptyCartText}>장바구니가 비어있습니다</Text>
              </View>
            ) : (
              <>
                <ScrollView style={styles.cartList}>
                  {cart.map((item, index) => (
                    <View
                      key={`${item.id}-${item.selectedOption}-${index}`}
                      style={styles.cartItem}
                    >
                      <View style={styles.cartItemInfo}>
                        <Text style={styles.cartItemName}>{item.name}</Text>
                        {item.selectedOption && (
                          <Text style={styles.cartItemOption}>
                            {item.selectedOption}
                          </Text>
                        )}
                        <Text style={styles.cartItemPrice}>
                          {item.price.toLocaleString()}원 × {item.quantity}
                        </Text>
                      </View>

                      <View style={styles.cartItemControls}>
                        <View style={styles.cartQuantityControls}>
                          <TouchableOpacity
                            style={styles.cartQuantityButton}
                            onPress={() =>
                              updateQuantity(
                                item.id,
                                item.selectedOption,
                                item.quantity - 1
                              )
                            }
                          >
                            <Ionicons name="remove" size={16} color="#fff" />
                          </TouchableOpacity>
                          <Text style={styles.cartQuantityText}>{item.quantity}</Text>
                          <TouchableOpacity
                            style={styles.cartQuantityButton}
                            onPress={() =>
                              updateQuantity(
                                item.id,
                                item.selectedOption,
                                item.quantity + 1
                              )
                            }
                          >
                            <Ionicons name="add" size={16} color="#fff" />
                          </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                          onPress={() =>
                            removeFromCart(item.id, item.selectedOption)
                          }
                        >
                          <Ionicons name="trash" size={20} color="#ff4757" />
                        </TouchableOpacity>
                      </View>

                      <Text style={styles.cartItemTotal}>
                        {(item.price * item.quantity).toLocaleString()}원
                      </Text>
                    </View>
                  ))}
                </ScrollView>

                <View style={styles.cartFooter}>
                  <View style={styles.cartTotalContainer}>
                    <Text style={styles.cartTotalLabel}>총 결제금액</Text>
                    <Text style={styles.cartTotalPrice}>
                      {getTotalPrice().toLocaleString()}원
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.checkoutButton}
                    onPress={handleCheckout}
                  >
                    <Text style={styles.checkoutButtonText}>결제하기</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* 교직원식당 모달 */}
      <Modal
        visible={facultyModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setFacultyModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>교직원식당 오늘의 메뉴</Text>
              <TouchableOpacity onPress={() => setFacultyModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.facultyMenuList}>
              <View style={styles.facultyDateCard}>
                <Ionicons name="calendar" size={20} color="#00d4ff" />
                <Text style={styles.facultyDate}>{menuData.faculty.date}</Text>
              </View>

              <View style={styles.facultyInfoCard}>
                <Ionicons name="information-circle" size={20} color="#ffa502" />
                <Text style={styles.facultyInfoText}>
                  뷔페형 식당으로 주문이 불가능합니다
                </Text>
              </View>

              {menuData.faculty.menu.map((item) => (
                <View key={item.id} style={styles.facultyMenuItem}>
                  <View style={styles.facultyMenuDot} />
                  <Text style={styles.facultyMenuName}>{item.name}</Text>
                  <Text style={styles.facultyMenuType}>{item.type}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* 이벤트 상세 모달 */}
      <Modal
        visible={eventDetailModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEventDetailModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>이벤트 상세</Text>
              <TouchableOpacity onPress={() => setEventDetailModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.facultyMenuList}>
              {featuredEvent && (
                <>
                  {/* 이벤트 아이콘 */}
                  <View style={styles.eventDetailIcon}>
                    <Text style={styles.eventDetailEmoji}>{featuredEvent.image}</Text>
                  </View>

                  {/* 카테고리 */}
                  <View style={styles.eventCategoryBadge}>
                    <Ionicons name="pricetag" size={16} color="#ff6b6b" />
                    <Text style={styles.eventCategoryText}>{featuredEvent.category}</Text>
                  </View>

                  {/* 제목 */}
                  <Text style={styles.eventDetailTitle}>{featuredEvent.title}</Text>

                  {/* 설명 */}
                  <Text style={styles.eventDetailDescription}>{featuredEvent.description}</Text>

                  {/* 할인율 */}
                  {featuredEvent.discountRate > 0 && (
                    <View style={styles.eventDiscountCard}>
                      <Ionicons name="pricetag" size={24} color="#ff6b6b" />
                      <Text style={styles.eventDiscountText}>
                        {featuredEvent.discountRate}% 할인
                      </Text>
                    </View>
                  )}

                  {/* 상세 정보 */}
                  <View style={styles.eventDetailSection}>
                    <Text style={styles.eventDetailSectionTitle}>상세 정보</Text>

                    <View style={styles.eventDetailItem}>
                      <View style={styles.eventDetailItemIcon}>
                        <Ionicons name="business" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.eventDetailItemContent}>
                        <Text style={styles.eventDetailItemLabel}>주최</Text>
                        <Text style={styles.eventDetailItemValue}>
                          {featuredEvent.organization}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.eventDetailItem}>
                      <View style={styles.eventDetailItemIcon}>
                        <Ionicons name="location" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.eventDetailItemContent}>
                        <Text style={styles.eventDetailItemLabel}>위치</Text>
                        <Text style={styles.eventDetailItemValue}>
                          {featuredEvent.location}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.eventDetailItem}>
                      <View style={styles.eventDetailItemIcon}>
                        <Ionicons name="calendar" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.eventDetailItemContent}>
                        <Text style={styles.eventDetailItemLabel}>기간</Text>
                        <Text style={styles.eventDetailItemValue}>
                          {featuredEvent.startDate} ~ {featuredEvent.endDate}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* 확인 버튼 */}
                  <TouchableOpacity 
                    style={styles.eventParticipateButton}
                    onPress={() => setEventDetailModalVisible(false)}
                  >
                    <Ionicons name="checkmark-circle" size={20} color="#0a1929" />
                    <Text style={styles.eventParticipateButtonText}>확인</Text>
                  </TouchableOpacity>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1929',
  },
  contentContainer: {
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a2d44',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  greeting: {
    color: '#8b99a8',
    fontSize: 14,
  },
  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bellIcon: {
    position: 'relative',
    padding: 10,
  },
  bellBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ff4757',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  featuredCard: {
    backgroundColor: '#1a2d44',
    borderRadius: 16,
    overflow: 'hidden',
    minHeight: 150,
    position: 'relative',
  },
  featuredIcon: {
    position: 'absolute',
    top: 15,
    left: 15,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0a1929',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredEmoji: {
    fontSize: 28,
  },
  discountBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#ff4757',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 1,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  featuredGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  featuredContent: {
    gap: 8,
  },
  featuredTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  featuredSubtitle: {
    color: '#8b99a8',
    fontSize: 14,
  },
  shortcutsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  shortcutCard: {
    backgroundColor: '#1a2d44',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '48%',
    minHeight: 140,
    justifyContent: 'center',
  },
  shortcutIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  shortcutTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  shortcutSubtitle: {
    color: '#8b99a8',
    fontSize: 12,
  },
  statusCard: {
    flexDirection: 'row',
    backgroundColor: '#1a2d44',
    borderRadius: 16,
    padding: 20,
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  statusDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
  },
  statusLabel: {
    color: '#8b99a8',
    fontSize: 14,
  },
  statusValue: {
    color: '#00d4ff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#0a1929',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '90%',
  },
  itemModalContainer: {
    backgroundColor: '#1a2d44',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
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
  categoryContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#0d2137',
    gap: 10,
  },
  categoryTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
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
  menuList: {
    flex: 1,
    padding: 20,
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
  itemModalBody: {
    padding: 20,
  },
  itemModalPrice: {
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
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyCartText: {
    color: '#8b99a8',
    fontSize: 18,
    marginTop: 20,
  },
  cartList: {
    flex: 1,
    padding: 20,
  },
  cartItem: {
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  cartItemInfo: {
    marginBottom: 10,
  },
  cartItemName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cartItemOption: {
    color: '#00d4ff',
    fontSize: 14,
    marginBottom: 4,
  },
  cartItemPrice: {
    color: '#8b99a8',
    fontSize: 14,
  },
  cartItemControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cartQuantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  cartQuantityButton: {
    backgroundColor: '#00d4ff',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartQuantityText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
  cartItemTotal: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  cartFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  cartTotalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  cartTotalLabel: {
    color: '#8b99a8',
    fontSize: 16,
  },
  cartTotalPrice: {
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
  facultyMenuList: {
    flex: 1,
    padding: 20,
  },
  facultyDateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  facultyDate: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  facultyInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffa50220',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ffa50240',
  },
  facultyInfoText: {
    color: '#ffa502',
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },
  facultyMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  facultyMenuDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00d4ff',
    marginRight: 12,
  },
  facultyMenuName: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
  },
  facultyMenuType: {
    color: '#8b99a8',
    fontSize: 14,
  },
  eventDetailIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1a2d44',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  eventDetailEmoji: {
    fontSize: 40,
  },
  eventCategoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    marginBottom: 20,
    backgroundColor: '#ff6b6b20',
    borderWidth: 1,
    borderColor: '#ff6b6b40',
  },
  eventCategoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ff6b6b',
  },
  eventDetailTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  eventDetailDescription: {
    color: '#8b99a8',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  eventDiscountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff6b6b20',
    padding: 15,
    borderRadius: 12,
    marginBottom: 30,
    marginHorizontal: 20,
    gap: 10,
    borderWidth: 1,
    borderColor: '#ff6b6b40',
  },
  eventDiscountText: {
    color: '#ff6b6b',
    fontSize: 20,
    fontWeight: 'bold',
  },
  eventDetailSection: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  eventDetailSectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  eventDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  eventDetailItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00d4ff20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  eventDetailItemContent: {
    flex: 1,
  },
  eventDetailItemLabel: {
    color: '#8b99a8',
    fontSize: 12,
    marginBottom: 4,
  },
  eventDetailItemValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  eventParticipateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00d4ff',
    padding: 18,
    borderRadius: 12,
    gap: 10,
    marginBottom: 20,
    marginHorizontal: 20,
  },
  eventParticipateButtonText: {
    color: '#0a1929',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
