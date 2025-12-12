import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  RefreshControl,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EventsScreen() {
  const { width } = useWindowDimensions();
  const isWeb = width > 768;

  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // 이벤트 가져오기
  const fetchEvents = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/events');
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (error) {
      console.error('이벤트 가져오기 실패:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEvents();
  };

  const openEventDetail = (event) => {
    setSelectedEvent(event);
    setModalVisible(true);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case '할인':
        return '#ff6b6b';
      case '이벤트':
        return '#00d4ff';
      case '공지':
        return '#ffa502';
      default:
        return '#8b99a8';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case '할인':
        return 'pricetag';
      case '이벤트':
        return 'gift';
      case '공지':
        return 'megaphone';
      default:
        return 'information-circle';
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>이벤트를 불러오는 중...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isWeb && { maxWidth: 1200, alignSelf: 'center', width: '100%' },
        ]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#00d4ff" />
        }
      >
        {events.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={80} color="#8b99a8" />
            <Text style={styles.emptyText}>진행 중인 이벤트가 없습니다</Text>
          </View>
        ) : (
          events.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() => openEventDetail(event)}
            >
              {/* 이벤트 헤더 */}
              <View style={styles.eventHeader}>
                <View style={styles.eventIcon}>
                  <Text style={styles.eventEmoji}>{event.image}</Text>
                </View>
                <View
                  style={[
                    styles.categoryBadge,
                    { backgroundColor: getCategoryColor(event.category) + '20' },
                  ]}
                >
                  <Ionicons
                    name={getCategoryIcon(event.category)}
                    size={14}
                    color={getCategoryColor(event.category)}
                  />
                  <Text
                    style={[styles.categoryText, { color: getCategoryColor(event.category) }]}
                  >
                    {event.category}
                  </Text>
                </View>
              </View>

              {/* 이벤트 제목 */}
              <Text style={styles.eventTitle}>{event.title}</Text>

              {/* 이벤트 설명 */}
              <Text style={styles.eventDescription} numberOfLines={2}>
                {event.description}
              </Text>

              {/* 이벤트 정보 */}
              <View style={styles.eventInfo}>
                <View style={styles.infoItem}>
                  <Ionicons name="business" size={16} color="#8b99a8" />
                  <Text style={styles.infoText}>{event.organization}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Ionicons name="location" size={16} color="#8b99a8" />
                  <Text style={styles.infoText}>{event.location}</Text>
                </View>
              </View>

              {/* 기간 */}
              <View style={styles.eventFooter}>
                <Ionicons name="time" size={16} color="#00d4ff" />
                <Text style={styles.dateText}>
                  {formatDate(event.startDate)} ~ {formatDate(event.endDate)}
                </Text>
                {event.discountRate > 0 && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{event.discountRate}% 할인</Text>
                  </View>
                )}
              </View>

              {/* 더보기 아이콘 */}
              <View style={styles.chevron}>
                <Ionicons name="chevron-forward" size={20} color="#8b99a8" />
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* 이벤트 상세 모달 */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, isWeb && { maxWidth: 600 }]}>
            {/* 모달 헤더 */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>이벤트 상세</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              {selectedEvent && (
                <>
                  {/* 이벤트 아이콘 */}
                  <View style={styles.modalIconContainer}>
                    <Text style={styles.modalEmoji}>{selectedEvent.image}</Text>
                  </View>

                  {/* 카테고리 */}
                  <View
                    style={[
                      styles.modalCategoryBadge,
                      {
                        backgroundColor: getCategoryColor(selectedEvent.category) + '20',
                        borderColor: getCategoryColor(selectedEvent.category),
                      },
                    ]}
                  >
                    <Ionicons
                      name={getCategoryIcon(selectedEvent.category)}
                      size={16}
                      color={getCategoryColor(selectedEvent.category)}
                    />
                    <Text
                      style={[
                        styles.modalCategoryText,
                        { color: getCategoryColor(selectedEvent.category) },
                      ]}
                    >
                      {selectedEvent.category}
                    </Text>
                  </View>

                  {/* 제목 */}
                  <Text style={styles.modalEventTitle}>{selectedEvent.title}</Text>

                  {/* 설명 */}
                  <Text style={styles.modalDescription}>{selectedEvent.description}</Text>

                  {/* 할인율 */}
                  {selectedEvent.discountRate > 0 && (
                    <View style={styles.modalDiscountCard}>
                      <Ionicons name="pricetag" size={24} color="#ff6b6b" />
                      <Text style={styles.modalDiscountText}>
                        {selectedEvent.discountRate}% 할인
                      </Text>
                    </View>
                  )}

                  {/* 상세 정보 */}
                  <View style={styles.detailSection}>
                    <Text style={styles.detailTitle}>상세 정보</Text>

                    <View style={styles.detailItem}>
                      <View style={styles.detailIcon}>
                        <Ionicons name="business" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>주최</Text>
                        <Text style={styles.detailValue}>{selectedEvent.organization}</Text>
                      </View>
                    </View>

                    <View style={styles.detailItem}>
                      <View style={styles.detailIcon}>
                        <Ionicons name="location" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>위치</Text>
                        <Text style={styles.detailValue}>{selectedEvent.location}</Text>
                      </View>
                    </View>

                    <View style={styles.detailItem}>
                      <View style={styles.detailIcon}>
                        <Ionicons name="calendar" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>시작일</Text>
                        <Text style={styles.detailValue}>{selectedEvent.startDate}</Text>
                      </View>
                    </View>

                    <View style={styles.detailItem}>
                      <View style={styles.detailIcon}>
                        <Ionicons name="calendar" size={20} color="#00d4ff" />
                      </View>
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>종료일</Text>
                        <Text style={styles.detailValue}>{selectedEvent.endDate}</Text>
                      </View>
                    </View>
                  </View>

                  {/* 확인 버튼 */}
                  <TouchableOpacity 
                    style={styles.participateButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Ionicons name="checkmark-circle" size={20} color="#0a1929" />
                    <Text style={styles.participateButtonText}>확인</Text>
                  </TouchableOpacity>
                </>
              )}
            </ScrollView>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a1929',
  },
  loadingText: {
    color: '#8b99a8',
    fontSize: 16,
    marginTop: 20,
  },
  scrollContent: {
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyText: {
    color: '#8b99a8',
    fontSize: 16,
    marginTop: 20,
  },
  eventCard: {
    backgroundColor: '#1a2d44',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  eventIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0a1929',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventEmoji: {
    fontSize: 28,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  eventTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  eventDescription: {
    color: '#8b99a8',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 15,
  },
  eventInfo: {
    marginBottom: 15,
    gap: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    color: '#8b99a8',
    fontSize: 14,
  },
  eventFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  discountBadge: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chevron: {
    position: 'absolute',
    top: 20,
    right: 20,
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
    alignSelf: 'center',
    width: '100%',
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
  modalContent: {
    flex: 1,
    padding: 20,
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1a2d44',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalEmoji: {
    fontSize: 40,
  },
  modalCategoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    marginBottom: 20,
    borderWidth: 1,
  },
  modalCategoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalEventTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  modalDescription: {
    color: '#8b99a8',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalDiscountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff6b6b20',
    padding: 15,
    borderRadius: 12,
    marginBottom: 30,
    gap: 10,
    borderWidth: 1,
    borderColor: '#ff6b6b40',
  },
  modalDiscountText: {
    color: '#ff6b6b',
    fontSize: 20,
    fontWeight: 'bold',
  },
  detailSection: {
    marginBottom: 30,
  },
  detailTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00d4ff20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    color: '#8b99a8',
    fontSize: 12,
    marginBottom: 4,
  },
  detailValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  participateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00d4ff',
    padding: 18,
    borderRadius: 12,
    gap: 10,
    marginBottom: 20,
  },
  participateButtonText: {
    color: '#0a1929',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
