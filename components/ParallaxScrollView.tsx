import BellIcon from '@/assets/icon/Bell';
import CameraIcon from '@/assets/icon/Camera';
import { ThemedView } from '@/components/ThemedView';
import { useBottomTabOverflow } from '@/components/ui/TabBarBackground';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { Feather } from '@expo/vector-icons';
import type { PropsWithChildren } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from 'react-native-reanimated';

const HEADER_HEIGHT = scaleHeight(47);

type Props = PropsWithChildren<{
  headerBackgroundColor: { dark: string; light: string, };
}>;

export default function ParallaxScrollView({
  children,
  headerBackgroundColor,
}: Props) {
  const colorScheme = 'light';
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollViewOffset(scrollRef);
  const bottom = useBottomTabOverflow();
  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
            [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75]
          ),
        },
        {
          scale: interpolate(scrollOffset.value, [-HEADER_HEIGHT, 0, HEADER_HEIGHT], [2, 1, 1]),
        },
      ],
    };
  });

  return (
    <ThemedView style={styles.container}>
      <View style={{ height: scaleHeight(52) }}></View>
      <Animated.ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        scrollIndicatorInsets={{ bottom }}
        contentContainerStyle={{ paddingBottom: bottom }}>
        <Animated.View
          style={[
            styles.header,
            { backgroundColor: headerBackgroundColor[colorScheme] },
            headerAnimatedStyle,
          ]}>
          <View style={{ height: scaleHeight(52), width: scaleWidth(369), flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#025FCA' , marginTop: 4}}>
            <View style={{ height: scaleHeight(36), width: scaleWidth(317), backgroundColor: '#FFFFFF', borderRadius: scaleHeight(317), justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
              <Feather name="search" size={scaleHeight(20)} color="#11161bff" />
              <TextInput
                placeholder="Tìm kiếm sản phẩm"
                style={{ width: scaleWidth(235), marginLeft: scaleWidth(10), lineHeight: scaleHeight(20),fontSize: scaleHeight(14), fontFamily: 'Epilogue' , }}
                placeholderTextColor={'#919EAB'}

              />
              <CameraIcon color="#013065" size={scaleHeight(20)} />
            </View>
            <TouchableOpacity style={{ height: scaleHeight(40), width: scaleWidth(40), justifyContent: 'center', alignItems: 'center' }}>
              <BellIcon color="#FFFFFF" size={scaleHeight(25)} />
              <View style={{ height: scaleHeight(10), width: scaleHeight(10), backgroundColor: '#FF5630', borderRadius: 10, borderColor: '#025FCA', borderWidth: scaleHeight(1), position: 'absolute', right: scaleHeight(10), top: scaleHeight(5) }}></View>
            </TouchableOpacity>
          </View>
        </Animated.View>
        <ThemedView style={styles.content}>{children}</ThemedView>
      </Animated.ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#025FCA'
  },
  header: {
    height: HEADER_HEIGHT,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#025FCA'
  },
  content: {
    flex: 1,
    gap: 16,
    overflow: 'hidden',
    backgroundColor: '#025FCA'
  },
});
