import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // 주문 가져오기
  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/orders');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (error) {
      console.error('주문 내역 가져오기 실패:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    
    // 3초마다 주문 상태 업데이트
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case '대기':
        return '#ffa502';
      case '준비중':
        return '#00d4ff';
      case '음식완료':
        return '#2ed573';
      default:
        return '#8b99a8';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case '대기':
        return 'time';
      case '준비중':
        return 'restaurant';
      case '음식완료':
        return 'checkmark-circle';
      default:
        return 'help-circle';
    }
  };

  if (loading) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>주문 내역을 불러오는 중...</Text>
      </View>
    );
  }

  if (orders.length === 0) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.emptyContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00d4ff" />
        }
      >
        <Ionicons name="receipt-outline" size={80} color="#8b99a8" />
        <Text style={styles.emptyText}>주문 내역이 없습니다</Text>
        <Text style={styles.emptySubtext}>메뉴를 주문해보세요!</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00d4ff" />
      }
    >
      {orders.map((order) => (
        <View key={order.id} style={styles.orderCard}>
          {/* 주문 헤더 */}
          <View style={styles.orderHeader}>
            <View style={styles.restaurantInfo}>
              <Ionicons name="restaurant" size={20} color="#00d4ff" />
              <Text style={styles.restaurantName}>{order.restaurantName}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
              <Ionicons name={getStatusIcon(order.status)} size={16} color={getStatusColor(order.status)} />
              <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                {order.status}
              </Text>
            </View>
          </View>

          {/* 주문 시간 */}
          <Text style={styles.orderTime}>{order.orderTime}</Text>

          {/* 준비 시간 (준비중일 때만 표시) */}
          {order.status === '준비중' && (
            <View style={styles.estimatedTimeContainer}>
              <Ionicons name="timer" size={20} color="#00d4ff" />
              <Text style={styles.estimatedTimeText}>
                약 {order.estimatedTime}분 소요 예상
              </Text>
            </View>
          )}

          {/* 주문 아이템들 */}
          <View style={styles.itemsContainer}>
            {order.items.map((item, index) => (
              <View key={index} style={styles.orderItem}>
                <Text style={styles.itemName}>
                  {item.name} {item.selectedOption ? `(${item.selectedOption})` : ''}
                </Text>
                <Text style={styles.itemQuantity}>×{item.quantity}</Text>
                <Text style={styles.itemPrice}>
                  {(item.price * item.quantity).toLocaleString()}원
                </Text>
              </View>
            ))}
          </View>

          {/* 총 금액 */}
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>총 결제금액</Text>
            <Text style={styles.totalPrice}>{order.totalPrice.toLocaleString()}원</Text>
          </View>

          {/* 상태별 메시지 */}
          {order.status === '음식완료' && (
            <View style={styles.completedMessage}>
              <Ionicons name="checkmark-circle" size={20} color="#2ed573" />
              <Text style={styles.completedMessageText}>음식이 준비되었습니다! 픽업해주세요.</Text>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1929',
  },
  contentContainer: {
    padding: 20,
  },
  orderCard: {
    backgroundColor: '#1a2d44',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  restaurantName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  orderTime: {
    color: '#8b99a8',
    fontSize: 14,
    marginBottom: 15,
  },
  estimatedTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00d4ff20',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    gap: 8,
  },
  estimatedTimeText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '600',
  },
  itemsContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 15,
    marginBottom: 15,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemName: {
    color: '#fff',
    fontSize: 15,
    flex: 1,
  },
  itemQuantity: {
    color: '#8b99a8',
    fontSize: 14,
    marginRight: 15,
  },
  itemPrice: {
    color: '#00d4ff',
    fontSize: 15,
    fontWeight: '600',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  totalLabel: {
    color: '#8b99a8',
    fontSize: 16,
  },
  totalPrice: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  completedMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2ed57320',
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
    gap: 8,
  },
  completedMessageText: {
    color: '#2ed573',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#0a1929',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
  },
  emptySubtext: {
    color: '#8b99a8',
    fontSize: 16,
    marginTop: 10,
  },
});
