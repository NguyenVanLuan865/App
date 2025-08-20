import React, { useEffect } from 'react';
import { TextProps, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

interface SlidingTextProps extends TextProps {
  value: string | number;
  height: number; 
}

const SlidingText = ({ value, style, height, ...props }: SlidingTextProps) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withSequence(
      withTiming(-height/2, { duration: 200 }),
      withTiming(height, { duration: 0 }),
      withTiming(0, { duration: 200 })
    );
  }, [value, translateY, height]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={{ height, overflow: 'hidden', justifyContent: 'center' }}>
      <Animated.Text style={[style, animatedStyle]} {...props}>
        {value}
      </Animated.Text>
    </View>
  );
};

export default SlidingText;