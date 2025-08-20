import FlameIcon from '@/assets/icon/FlameIcon';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    clamp,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

const SLIDER_WIDTH = scaleWidth(132);
const TRACK_HEIGHT = scaleHeight(6);
const THUMB_SIZE = scaleHeight(18);
const SLIDER_RANGE = SLIDER_WIDTH - THUMB_SIZE;

interface CustomSliderProps {
  value: number; 
  onValueChange: (newValue: number) => void;
}

const CustomSlider = ({ value, onValueChange }: CustomSliderProps) => {
  const translateX = useSharedValue((value / 100) * SLIDER_RANGE);
  const isSliding = useSharedValue(false);
  const startX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withSpring((88 / 100) * SLIDER_RANGE);
  }, [value, translateX]);

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      isSliding.value = true;
      startX.value = translateX.value;
    })
    .onUpdate((event) => {
      translateX.value = clamp(startX.value + event.translationX, 0, SLIDER_RANGE);
      const newPercentage = Math.round((translateX.value / SLIDER_RANGE) * 100);
      runOnJS(onValueChange)(newPercentage);
    })
    .onEnd(() => {
      isSliding.value = false;
    });

  const tapGesture = Gesture.Tap().onEnd((event) => {
    const newPosition = clamp(event.x - THUMB_SIZE / 2, 0, SLIDER_RANGE);
    translateX.value = withSpring(newPosition);
    const newPercentage = Math.round((newPosition / SLIDER_RANGE) * 100);
    runOnJS(onValueChange)(newPercentage);
  });

  const composedGesture = Gesture.Race(tapGesture, panGesture);

  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    scale: withSpring(isSliding.value ? 1.2 : 1),
  }));

  const minTrackAnimatedStyle = useAnimatedStyle(() => ({
    width: translateX.value + THUMB_SIZE / 2,
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <View style={styles.sliderContainer}>
        <View style={styles.track} />
        <Animated.View style={[styles.minTrack, minTrackAnimatedStyle]}>
          <LinearGradient
            colors={["#FF5630", "#B71D18"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        <Animated.View style={[styles.thumb, thumbAnimatedStyle]}>
          <FlameIcon size={THUMB_SIZE} />
        </Animated.View>
      </View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    width: SLIDER_WIDTH,
    height: THUMB_SIZE,
    justifyContent: 'center',
  },
  track: {
    width: '100%',
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: 'rgba(255,86,48,0.2)',
  },
  minTrack: {
    position: 'absolute',
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    overflow: 'hidden',
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomSlider;