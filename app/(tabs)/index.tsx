
import { Data1, Data2, Data3, Data4, Data5, Data6 } from '@/assets/data/Data';
import BoxIcon from '@/assets/icon/BoxIcon';
import DocumentIcon from '@/assets/icon/DocumentIcon';
import LikeIcon from '@/assets/icon/Like';
import ShieldIcon from '@/assets/icon/ShieldIcon';
import StarIcon from '@/assets/icon/Star';
import HeaderSearch from '@/components/HeaderSearch';
import NewsCard from '@/components/News';
import Slice from '@/components/Slice';
import TitledHeader from '@/components/TilteCard';
import HeaderFlashSale from '@/components/ui/HeaderFlashSale';
import ProductCarousel from '@/components/ui/ProductCarousel';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import { Alert, Animated, FlatList, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
export default function HomeScreen() {
  const handleAddToCart = (product: any) => {
    Alert.alert('Thêm thành công', `Đã thêm "${product.name}" vào giỏ hàng!`);
  };
  const handlePressNews = (news: any) => {
    Alert.alert('Đã nhấn vào tin tức', news.title);
  };

  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  const scrollX = useRef(new Animated.Value(0)).current;
  const indicatorWidth = scaleWidth(24);
  const indicatorPosition = scrollX.interpolate({
    inputRange: [0, contentWidth - containerWidth],
    outputRange: [0, scaleWidth(60) - indicatorWidth],
    extrapolate: 'clamp',
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeaderSearch />
      <ScrollView >
        <View style={{ backgroundColor: '#025FCA', alignItems: 'center' }}>

          <View style={{ backgroundColor: '#F9FAFB', width: scaleWidth(393), borderTopRightRadius: scaleHeight(12), borderTopLeftRadius: scaleHeight(12), alignItems: 'center' }}>
            <Image source={require('@/assets/images/banner.png')} style={{ height: scaleHeight(65), width: scaleWidth(369), marginTop: scaleHeight(25), borderRadius: scaleHeight(8) }} />
            <View style={{ height: scaleHeight(151), width: scaleWidth(369), marginTop: scaleHeight(25), borderRadius: scaleHeight(8) }} >
              <Text style={{ fontSize: scaleHeight(16), color: '#013065', fontFamily: 'Epilogue', fontWeight: '800' }}>Danh Mục Tiêu Biểu</Text>
              <FlatList
                data={Data6}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.representativeStyle}>
                    <Image source={item.source} style={styles.representativeImg} resizeMode='cover' />
                    <Text style={styles.representativeText}>{item.title}</Text>
                  </TouchableOpacity>
                )}
                onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
                onContentSizeChange={(width) => setContentWidth(width)}
                onScroll={Animated.event(
                  [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                  { useNativeDriver: false }
                )}
                pagingEnabled={true}
                scrollEventThrottle={16}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ marginTop: scaleHeight(8), height: scaleHeight(98) }}
              />
              {indicatorWidth > 0 && (
                <View style={styles.indicatorTrack}>
                  <Animated.View
                    style={[
                      styles.indicator,
                      {
                        width: indicatorWidth,
                        transform: [{ translateX: indicatorPosition }]
                      }
                    ]}
                  />
                </View>
              )}
            </View>
            <View style={{ height: scaleHeight(20), }} />
            <Slice />
            <View style={{ height: scaleHeight(20), width: scaleWidth(369), }} />
            <ImageBackground
              source={require('@/assets/images/blur.png')}
              resizeMode='stretch'
              style={{ height: scaleHeight(400), width: scaleWidth(393) }}>
              <View style={{ height: scaleHeight(359), width: scaleWidth(381), justifyContent: 'center', marginTop: scaleHeight(12) }}>
                <HeaderFlashSale />
                <ProductCarousel
                  data={Data1}
                  onAddToCart={handleAddToCart}
                  onSeeMore={() => Alert.alert('Xem thêm', 'Sản phẩm nổi bật')}
                />
              </View>

            </ImageBackground>

            <View style={{ height: scaleHeight(20), width: scaleWidth(369), }} />
            <TitledHeader
              title='Thương Hiệu Nổi Bậc'
              icon={<ShieldIcon size={24} />}
            />
            <View style={{ height: scaleHeight(151), width: scaleWidth(369) }}>
              <View style={{ height: scaleHeight(115.3), width: scaleWidth(369), marginTop: 10, }}>
                <FlatList
                  data={Data4}
                  renderItem={({ item }) => (
                    <View style={styles.itemContainer}>
                      <Image source={item.source} style={styles.logo} resizeMode="contain" />
                    </View>
                  )}
                  columnWrapperStyle={styles.row}
                  keyExtractor={item => item.id}
                  numColumns={5}
                />
              </View>

            </View>

            <View style={{ height: scaleHeight(355), width: scaleWidth(393), }}>
              <View style={{ height: scaleHeight(359), width: scaleWidth(381), justifyContent: 'center' }}>
                <TitledHeader
                  title='Sản Phẩm Bán Chạy'
                  icon={<LikeIcon size={24} />}
                  onSeeMore={() => Alert.alert('Thông báo', 'Đã nhấn xem thêm!')}
                />
                <ProductCarousel
                  data={Data3}

                  onAddToCart={handleAddToCart}
                  onSeeMore={() => Alert.alert('Xem thêm', 'Sản phẩm nổi bật')}
                />
              </View>
            </View>


            <View style={{ height: scaleHeight(270), width: scaleWidth(393), flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginTop: scaleHeight(20) }}>
              <View style={{ height: scaleHeight(270), width: scaleWidth(177), borderRadius: scaleHeight(12), justifyContent: 'space-between' }}>
                <View style={[styles.box2, { backgroundColor: '#B71D18' }]}>
                  <Text style={[styles.textbox2, { width: scaleWidth(47), color: '#FFFFFF' }]}>MUA 1 TẶNG 1</Text>
                  <Image source={require('@/assets/images/box2a.png')} style={{ height: scaleHeight(115), width: scaleWidth(82.2) }} />
                </View>
                <View style={[styles.box2, { backgroundColor: '#FFAB00' }]}>
                  <Text style={[styles.textbox2, { width: scaleWidth(56), color: '#1C252E' }]}>XÃ KHO GIÁ GỐC</Text>
                  <Image source={require('@/assets/images/box2b.png')} style={{ height: scaleHeight(86.8), width: scaleWidth(80.5) }} />
                </View>
              </View>
              <View style={{ height: scaleHeight(270), width: scaleWidth(177), borderRadius: scaleHeight(12), backgroundColor: '#025FCA' }}>
                <LinearGradient
                  colors={['#FFF5CC', '#FFD666']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientBox}
                >
                  <Text style={styles.textbox1}>
                    Mới cực hot
                  </Text>
                </LinearGradient>
                <Text style={[styles.textbox1a, { fontSize: scaleHeight(14), marginTop: scaleHeight(25), }]}>ĐỒNG GIÁ</Text>
                <Text style={[styles.textbox1a, { fontSize: scaleHeight(32) }]}>299K</Text>
                <Image source={require('@/assets/images/box1.png')} style={styles.boximg1} />
              </View>
            </View>

            <View style={{ height: scaleHeight(359), width: scaleWidth(393), marginTop: scaleHeight(15) }}>
              <View style={{ height: scaleHeight(359), width: scaleWidth(381), justifyContent: 'center' }}>
                <TitledHeader
                  title='Dành Cho bạn'
                  icon={<StarIcon size={24} />}
                  onSeeMore={() => Alert.alert('Thông báo', 'Đã nhấn xem thêm!')}
                />
                <ProductCarousel
                  data={Data2}
                  onAddToCart={handleAddToCart}
                  onSeeMore={() => Alert.alert('Xem thêm', 'Sản phẩm nổi bật')}
                  showSeeAllCard={true}
                />
              </View>

            </View>

            <View style={{ height: scaleHeight(20), width: scaleWidth(369), }} />

            <View style={{ height: scaleHeight(359), width: scaleWidth(393), backgroundColor: '#025FCA', }}>

              <View style={{ height: scaleHeight(359), width: scaleWidth(381), backgroundColor: '#025FCA', justifyContent: 'center' }}>
                <TitledHeader
                  title='Hàng Mới Về'
                  icon={<BoxIcon size={24} />}
                  onSeeMore={() => Alert.alert('Thông báo', 'Đã nhấn xem thêm!')}
                  colors='#FFFFFF'
                />
                <ProductCarousel
                  data={Data2}
                  onAddToCart={handleAddToCart}
                  onSeeMore={() => Alert.alert('Xem thêm', 'Sản phẩm nổi bật')}
                />
              </View>

            </View>

            <View style={{ width: scaleWidth(393) }}>
              <View style={{ width: scaleWidth(381), marginTop: scaleHeight(20) }}>
                <TitledHeader
                  title='Bài Viết Nổi Bật'
                  icon={<DocumentIcon size={24} />}
                  onSeeMore={() => Alert.alert('Thông báo', 'Đã nhấn xem thêm!')}
                />
                <FlatList
                  data={Data5}
                  renderItem={({ item }) => (
                    <NewsCard news={item} onPress={handlePressNews} />
                  )}
                  keyExtractor={item => item.id}
                />
              </View>

            </View>

          </View>
        </View>

      </ScrollView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  itemContainer: {
    height: scaleHeight(53.3),
    width: scaleWidth(68),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: scaleHeight(5.81),
  },
  logo: {
    height: scaleHeight(43.63),
    width: scaleWidth(58.3),
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: scaleHeight(5),
  },
  box2: {
    height: scaleHeight(129),
    width: scaleWidth(177),
    borderRadius: scaleHeight(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly'
  },
  textbox2: {
    fontSize: scaleHeight(14),
    fontWeight: '700',
    height: scaleHeight(40),
    fontFamily: 'Epilogue',
  },
  textbox1: {
    fontSize: scaleHeight(12),
    fontWeight: '600',
    color: '#B71D18'
  },
  gradientBox: {
    height: scaleHeight(20),
    width: scaleWidth(100),
    borderTopRightRadius: scaleHeight(999),
    borderBottomRightRadius: scaleHeight(999),
    marginTop: scaleHeight(8),
  },
  textbox1a: {
    fontFamily: 'Epilogue',
    fontWeight: '700',
    color: '#FFFFFF',
    width: scaleWidth(80),
    marginLeft: scaleWidth(15),
  },
  boximg1: {
    height: scaleHeight(125.7),
    width: scaleWidth(159.3),
    marginTop: scaleHeight(8),
    marginLeft: scaleWidth(17.7),
  },
  representativeStyle: {
    height: scaleHeight(98),
    width: scaleWidth(79),
    backgroundColor: 'white',
    alignItems: 'center',
    marginInlineEnd: scaleWidth(4),
    borderRadius: scaleHeight(8),
  },
  representativeImg: {
    height: scaleHeight(50),
    width: scaleWidth(50),
    marginTop: scaleHeight(2),
  },
  representativeText: {
    fontSize: scaleHeight(12),
    fontFamily: 'Epilogue',
    fontWeight: '500',
    color: '#1C252E',
    lineHeight: scaleHeight(16),
    width: scaleWidth(71),
    textAlign: 'center',
    marginTop: scaleHeight(5),
  },
  indicatorTrack: {
    height: scaleHeight(8),
    borderRadius: scaleHeight(4),
    backgroundColor: '#DFE3E8',
    justifyContent: 'center',
    width: scaleWidth(60),
    alignSelf: 'center',
  },
  indicator: {
    height: scaleHeight(6),
    borderRadius: scaleHeight(3),
    backgroundColor: '#025FCA',
  },
});

