import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { CartProvider } from './context/CartContext';

// 화면 컴포넌트들
import HomeScreen from './screens/HomeScreen';
import EventsScreen from './screens/EventsScreen';
import OrdersScreen from './screens/OrdersScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#00d4ff',
            tabBarInactiveTintColor: '#8b99a8',
            tabBarStyle: {
              backgroundColor: '#0a1929',
              borderTopColor: 'rgba(255, 255, 255, 0.1)',
              borderTopWidth: 1,
            },
            headerStyle: {
              backgroundColor: '#0a1929',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: '홈',
              headerTitle: '캠퍼스 음식 주문',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="home" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Events"
            component={EventsScreen}
            options={{
              title: '이벤트',
              headerTitle: '교내 이벤트',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="megaphone" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Orders"
            component={OrdersScreen}
            options={{
              title: '주문',
              headerTitle: '주문 내역',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="restaurant" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: '마이',
              headerTitle: '프로필',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="person" size={size} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}

