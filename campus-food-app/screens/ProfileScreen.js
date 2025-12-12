import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

export default function ProfileScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const isWeb = width > 768;
  
  const [orders, setOrders] = useState([]);

  // 주문 통계 가져오기
  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/orders');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
        console.log('마이페이지 주문 업데이트:', data.length, '건');
      }
    } catch (error) {
      console.error('주문 내역 가져오기 실패:', error);
    }
  };

  // 화면이 포커스될 때마다 업데이트
  useFocusEffect(
    React.useCallback(() => {
      fetchOrders();
      
      // 5초마다 자동 업데이트
      const interval = setInterval(fetchOrders, 5000);
      
      return () => clearInterval(interval);
    }, [])
  );

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: '김지민',
    studentId: '2021123456',
    major: '컴퓨터공학과',
    phone: '010-1234-5678',
    email: 'jimin@university.ac.kr',
  });

  const [editedInfo, setEditedInfo] = useState({ ...userInfo });

  const handleSaveProfile = () => {
    setUserInfo({ ...editedInfo });
    setEditModalVisible(false);
    Alert.alert('성공', '프로필이 업데이트되었습니다.');
  };

  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === '음식완료').length;
  const totalSpent = orders.reduce((sum, order) => sum + order.totalPrice, 0);

  const menuItems = [
    {
      id: 1,
      icon: 'person',
      title: '프로필 수정',
      onPress: () => setEditModalVisible(true),
    },
    {
      id: 2,
      icon: 'receipt',
      title: '주문 내역',
      subtitle: `총 ${totalOrders}건`,
      onPress: () => navigation.navigate('Orders'),
    },
    {
      id: 3,
      icon: 'wallet',
      title: '결제 수단',
      subtitle: '카드 관리',
      onPress: () => Alert.alert('준비 중', '카드 관리 기능 준비중입니다.'),
    },
    {
      id: 4,
      icon: 'notifications',
      title: '알림 설정',
      subtitle: '주문 알림 켜기/끄기',
      onPress: () => Alert.alert('준비 중', '알림 설정 기능 준비중입니다.'),
    },
    {
      id: 5,
      icon: 'help-circle',
      title: '고객센터',
      subtitle: '문의하기',
      onPress: () => Alert.alert('고객센터', '이메일: support@campus.ac.kr'),
    },
    {
      id: 6,
      icon: 'settings',
      title: '설정',
      onPress: () => Alert.alert('준비 중', '설정 기능 준비중입니다.'),
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isWeb && { maxWidth: 1200, alignSelf: 'center', width: '100%' },
        ]}
      >
        {/* 프로필 카드 */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👤</Text>
            </View>
            <View style={styles.levelBadge}>
              <Ionicons name="star" size={12} color="#ffa502" />
              <Text style={styles.levelText}>VIP</Text>
            </View>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{userInfo.name}</Text>
            <Text style={styles.profileDetails}>
              {userInfo.studentId} • {userInfo.major}
            </Text>
            <Text style={styles.profileEmail}>{userInfo.email}</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setEditModalVisible(true)}
          >
            <Ionicons name="create" size={20} color="#00d4ff" />
          </TouchableOpacity>
        </View>

        {/* 통계 카드 */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="receipt" size={24} color="#00d4ff" />
            <Text style={styles.statValue}>{totalOrders}</Text>
            <Text style={styles.statLabel}>총 주문</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle" size={24} color="#2ed573" />
            <Text style={styles.statValue}>{completedOrders}</Text>
            <Text style={styles.statLabel}>완료된 주문</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="wallet" size={24} color="#ffa502" />
            <Text style={styles.statValue}>{(totalSpent / 1000).toFixed(0)}K</Text>
            <Text style={styles.statLabel}>총 결제금액</Text>
          </View>
        </View>

        {/* 메뉴 리스트 */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon} size={24} color="#00d4ff" />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                {item.subtitle && (
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                )}
              </View>
              <Ionicons name="chevron-forward" size={20} color="#8b99a8" />
            </TouchableOpacity>
          ))}
        </View>

        {/* 로그아웃 버튼 */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert('로그아웃', '로그아웃 하시겠습니까?', [
              { text: '취소', style: 'cancel' },
              {
                text: '로그아웃',
                style: 'destructive',
                onPress: () => Alert.alert('알림', '로그아웃 되었습니다.'),
              },
            ])
          }
        >
          <Ionicons name="log-out" size={20} color="#ff4757" />
          <Text style={styles.logoutText}>로그아웃</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>v1.0.0</Text>
      </ScrollView>

      {/* 프로필 수정 모달 */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, isWeb && { maxWidth: 600 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>프로필 수정</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>이름</Text>
                <TextInput
                  style={styles.input}
                  value={editedInfo.name}
                  onChangeText={(text) =>
                    setEditedInfo({ ...editedInfo, name: text })
                  }
                  placeholderTextColor="#8b99a8"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>학번</Text>
                <TextInput
                  style={styles.input}
                  value={editedInfo.studentId}
                  onChangeText={(text) =>
                    setEditedInfo({ ...editedInfo, studentId: text })
                  }
                  placeholderTextColor="#8b99a8"
                  editable={false}
                />
                <Text style={styles.inputHint}>학번은 변경할 수 없습니다</Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>학과</Text>
                <TextInput
                  style={styles.input}
                  value={editedInfo.major}
                  onChangeText={(text) =>
                    setEditedInfo({ ...editedInfo, major: text })
                  }
                  placeholderTextColor="#8b99a8"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>전화번호</Text>
                <TextInput
                  style={styles.input}
                  value={editedInfo.phone}
                  onChangeText={(text) =>
                    setEditedInfo({ ...editedInfo, phone: text })
                  }
                  placeholderTextColor="#8b99a8"
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>이메일</Text>
                <TextInput
                  style={styles.input}
                  value={editedInfo.email}
                  onChangeText={(text) =>
                    setEditedInfo({ ...editedInfo, email: text })
                  }
                  placeholderTextColor="#8b99a8"
                  keyboardType="email-address"
                />
              </View>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveButtonText}>저장하기</Text>
              </TouchableOpacity>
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
  scrollContent: {
    padding: 20,
  },
  profileCard: {
    backgroundColor: '#1a2d44',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(0, 212, 255, 0.3)',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 20,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#0a1929',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#00d4ff',
  },
  avatarText: {
    fontSize: 32,
  },
  levelBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#ffa502',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 2,
  },
  levelText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileDetails: {
    color: '#8b99a8',
    fontSize: 14,
    marginBottom: 4,
  },
  profileEmail: {
    color: '#00d4ff',
    fontSize: 13,
  },
  editButton: {
    padding: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1a2d44',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 4,
  },
  statLabel: {
    color: '#8b99a8',
    fontSize: 12,
  },
  menuSection: {
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#00d4ff20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  menuSubtitle: {
    color: '#8b99a8',
    fontSize: 13,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff475720',
    padding: 16,
    borderRadius: 12,
    gap: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ff475740',
  },
  logoutText: {
    color: '#ff4757',
    fontSize: 16,
    fontWeight: '600',
  },
  versionText: {
    color: '#8b99a8',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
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
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1a2d44',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  inputHint: {
    color: '#8b99a8',
    fontSize: 12,
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: '#00d4ff',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  saveButtonText: {
    color: '#0a1929',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
