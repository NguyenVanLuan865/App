import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
const data = [
  { id: 1, },
  { id: 2, },
  { id: 3, }, 
];
const Slide = () => {
  return (
    <View style={styles.container}>
    <SwiperFlatList 
      autoplay 
      autoplayDelay={3} 
      autoplayLoop 
      autoplayLoopKeepAnimation 
      index={3} 
      showPagination 
      paginationStyleItem={{marginTop:scaleHeight(20), height: scaleHeight(3), width: scaleWidth(10), marginHorizontal: 4, backgroundColor:'#C4CDD5'}} 
      paginationStyleItemActive={{backgroundColor: "#025FCA", width: scaleWidth(20),}} 
      data={data}
      renderItem={({item})=> (
        <View style={styles.child}>
          <View style={styles.innerBorder}>
            <Image
              source={require('@/assets/images/banner_small.png')}
              style={styles.innerImage}
            />
          </View>
        </View>
      )}
    />
  </View>
  );
}

const styles = StyleSheet.create({
  container: { height: scaleHeight(181),alignItems:'center', justifyContent: 'center' },
  child: { justifyContent: 'center' , alignItems:'center',  },
  innerBorder: {
    height: scaleHeight(181),
    width: scaleWidth(393),
    alignItems: 'center',
  },
  innerImage: {
    height: scaleHeight(170),
    width: scaleWidth(369),
    borderRadius: scaleHeight(8),
  },
});

export default Slide;