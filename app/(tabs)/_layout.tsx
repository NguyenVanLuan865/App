import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, Text, View } from 'react-native';

import CategoryIcon from '@/assets/icon/CategoryIcon';
import DocumentIcon from '@/assets/icon/DocumentIcon';
import HomeIcon from '@/assets/icon/Home';
import ShoppingBagIcon from '@/assets/icon/ShoppingBagIcon';
import UserIcon from '@/assets/icon/UserIcon';
import CustomTabBar from '@/components/CustomTabBar';
import { HapticTab } from '@/components/HapticTab';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {},
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color }) => <HomeIcon size={scaleHeight(24)} color={color} />,
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: 'Giỏ hàng',
          tabBarIcon: ({ color }) =>
            <View style={{height: scaleHeight(24), width: scaleWidth(36), justifyContent: 'center', alignItems: 'center'}}>
              <ShoppingBagIcon size={scaleHeight(24)} color={color} />
              <View style={{backgroundColor: '#F53F3F', height: scaleHeight(16), width: scaleWidth(16), borderRadius:  scaleWidth(16), justifyContent: 'center', alignItems: 'center', position: 'absolute', top: scaleHeight(-6), right: scaleWidth(-1)}}>
                <Text style={{fontSize: scaleHeight(8), fontWeight: '600', color: '#FFFFFF'}}>12</Text>
              </View>
            </View>,
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Danh mục',
          tabBarIcon: ({ color }) => <CategoryIcon size={scaleHeight(24)} color={color} />,
        }}
      />
      <Tabs.Screen
        name="category"
        options={{
          title: 'Tin tức',
          tabBarIcon: ({ color }) => <DocumentIcon size={scaleHeight(24)} color={color} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Tài khoản',
          tabBarIcon: ({ color }) => <UserIcon size={scaleHeight(24)} color={color} />,
        }}
      />

    </Tabs>
  );
}
