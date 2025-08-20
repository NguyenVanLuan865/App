import CategoryScreen from '@/components/CategoryScreen';
import HeaderSearch from '@/components/HeaderSearch';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { Alert, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';


export default function HomeScreen() {
  const handleAddToCart = (product: any) => {
    Alert.alert('Thêm thành công', `Đã thêm "${product.name}" vào giỏ hàng!`);
  };
  const handlePressNews = (news: any) => {
    Alert.alert('Đã nhấn vào tin tức', news.title);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeaderSearch showBackButton={true}/>
      <CategoryScreen />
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
  }
});
