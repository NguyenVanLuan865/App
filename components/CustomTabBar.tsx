import { scaleHeight } from '@/constants/Dimension';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const { width } = useWindowDimensions();
  const tabWidth = width / state.routes.length;

  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withSpring(state.index * tabWidth, {
      damping: 15,
      stiffness: 120,
    });
  }, [state.index, tabWidth, translateX]);

  const animatedIndicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View style={styles.tabBarContainer}>
      <Animated.View style={[styles.slidingIndicatorContainer, { width: tabWidth }, animatedIndicatorStyle]}>
        <LinearGradient
          colors={['rgba(2, 95, 202, 0.4)', 'transparent']}
          style={styles.activeIndicatorShadow}
        />
        <View style={styles.activeIndicator} />
      </Animated.View>

      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.title !== undefined ? options.title : route.name;
        const Icon = options.tabBarIcon;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.tabButton}
          >
            {Icon && <Icon focused={isFocused} color={isFocused ? '#025FCA' : '#666'} size={28} />}
            <Text style={{ color: isFocused ? '#025FCA' : '#666', fontSize: 10 }}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    height: scaleHeight(60),
    backgroundColor: 'white',
    borderTopColor: '#f0f0f0',
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slidingIndicatorContainer: {
    position: 'absolute',
    top: 0,
    height: '100%', 
    alignItems: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    width: '60%',
    height: scaleHeight(3),
    backgroundColor: '#025FCA',
    borderBottomLeftRadius: scaleHeight(10), 
    borderBottomRightRadius: scaleHeight(10), 
  },
  activeIndicatorShadow: {
    position: 'absolute',
     
    width: '60%',
    height: scaleHeight(10), 
  },
});

export default CustomTabBar;