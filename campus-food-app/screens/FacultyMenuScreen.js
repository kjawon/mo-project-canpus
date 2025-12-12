import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { menuData } from '../data/menuData';

export default function FacultyMenuScreen() {
  const facultyMenu = menuData.faculty;

  const getTypeIcon = (type) => {
    switch (type) {
      case '메인':
        return 'restaurant';
      case '국/찌개':
        return 'water';
      case '반찬':
        return 'leaf';
      case '후식':
        return 'ice-cream';
      default:
        return 'ellipse';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case '메인':
        return '#ff6b6b';
      case '국/찌개':
        return '#4ecdc4';
      case '반찬':
        return '#95e1d3';
      case '후식':
        return '#ffa502';
      default:
        return '#8b99a8';
    }
  };

  const groupedMenu = facultyMenu.menu.reduce((acc, item) => {
    if (!acc[item.type]) {
      acc[item.type] = [];
    }
    acc[item.type].push(item);
    return acc;
  }, {});

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Ionicons name="calendar" size={24} color="#00d4ff" />
        <Text style={styles.dateText}>{facultyMenu.date}</Text>
      </View>

      {/* 안내 메시지 */}
      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={24} color="#ffa502" />
        <Text style={styles.infoText}>
          교직원식당은 뷔페형 식당입니다.{'\n'}
          메뉴 조회만 가능하며 주문은 불가능합니다.
        </Text>
      </View>

      {/* 메뉴 그룹별 표시 */}
      {Object.keys(groupedMenu).map((type) => (
        <View key={type} style={styles.menuSection}>
          <View style={styles.sectionHeader}>
            <View
              style={[
                styles.typeIconContainer,
                { backgroundColor: getTypeColor(type) + '30' },
              ]}
            >
              <Ionicons name={getTypeIcon(type)} size={24} color={getTypeColor(type)} />
            </View>
            <Text style={styles.sectionTitle}>{type}</Text>
          </View>

          <View style={styles.itemsContainer}>
            {groupedMenu[type].map((item) => (
              <View key={item.id} style={styles.menuItem}>
                <View style={[styles.itemDot, { backgroundColor: getTypeColor(type) }]} />
                <Text style={styles.itemName}>{item.name}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* 푸터 메시지 */}
      <View style={styles.footerCard}>
        <Ionicons name="heart" size={20} color="#ff6b6b" />
        <Text style={styles.footerText}>맛있게 드세요! 😊</Text>
      </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2d44',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#00d4ff30',
  },
  dateText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffa50220',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ffa50240',
  },
  infoText: {
    color: '#ffa502',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  menuSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  itemsContainer: {
    backgroundColor: '#1a2d44',
    borderRadius: 12,
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  itemDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  itemName: {
    color: '#fff',
    fontSize: 16,
  },
  footerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a2d44',
    padding: 20,
    borderRadius: 12,
    marginTop: 10,
  },
  footerText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
  },
});
