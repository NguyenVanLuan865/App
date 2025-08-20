import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import React from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import ProductCard from '../ProductCard';
import { Product } from '../type';



interface ProductCarouselProps {
  data: Product[];
  onSeeMore?: () => void;
  onAddToCart: (product: Product) => void;
  showSeeAllCard?: boolean;
}
const SeeAllCard = () => (
  <TouchableOpacity
    style={styles.seeAllCard}
  >
    <Image source={require('@/assets/images/ads_bannerx2.png')} resizeMode='contain' style={{width: scaleWidth(148), height: scaleHeight(291)}} />
  </TouchableOpacity>
);

const ProductCarousel = ({
  data,
  onAddToCart,
  showSeeAllCard = false,
}: ProductCarouselProps) => {

  return (
    <View>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <ProductCard product={item} onAddToCart={onAddToCart} />
        )}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={showSeeAllCard ? <SeeAllCard /> : null}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 10,
  },
  seeAllCard: {
    width: scaleWidth(148),
    borderRadius: scaleHeight(8),
    overflow: 'hidden',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  }
});

export default ProductCarousel;