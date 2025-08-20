import ArrowRightIcon from '@/assets/icon/ArrowRightIcon';
import DoubleArrowIcon from '@/assets/icon/DoubleArrowIcon';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import MasterSidebar from './MasterSidebar';
import { MasterCategoryItem, SubCategoryItem, SubCategorySection } from './type';

const SHARED_DETAIL_DATA: SubCategorySection[] = [
  {
    title: 'Sub category 1',
    data: [
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub1.png') },
      { id: 's1-1', name: 'Bộ lọc trong cabin', image: require('@/assets/images/sub2.jpg') },
      { id: 's1-1', name: 'Bộ lọc nhiên liệu', image: require('@/assets/images/sub3.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub4.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub5.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub6.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub7.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub8.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub9.png') },
    ],
  },
  {
    title: 'Sub category 2',
    data: [
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub1.png') },
      { id: 's1-1', name: 'Bộ lọc trong cabin', image: require('@/assets/images/sub2.jpg') },
      { id: 's1-1', name: 'Bộ lọc nhiên liệu', image: require('@/assets/images/sub3.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub4.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub5.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub6.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub7.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub8.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub9.png') },

    ],
  },
  {
    title: 'Sub category 3',
    data: [
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub1.png') },
      { id: 's1-1', name: 'Bộ lọc trong cabin', image: require('@/assets/images/sub2.jpg') },
      { id: 's1-1', name: 'Bộ lọc nhiên liệu', image: require('@/assets/images/sub3.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub4.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub5.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub6.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub7.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub8.png') },
      { id: 's1-1', name: 'Bộ lọc gió', image: require('@/assets/images/sub9.png') },
    ],
  },
];
const MASTER_CATEGORIES: MasterCategoryItem[] = [
  { id: '1', name: 'Bộ Lọc Dầu' },
  { id: '2', name: 'Bộ Lọc Không Khí' },
  { id: '3', name: 'Bộ Lọc Nhiên Liệu' },
  { id: '4', name: 'Bộ Lọc Dầu' },
  { id: '5', name: 'Bộ Lọc Dầu' },
  { id: '6', name: 'Bộ Lọc Dầu' },
  { id: '7', name: 'Bộ Lọc Dầu' },
];

const CategoryScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(MASTER_CATEGORIES[0]);
  const detailSections = SHARED_DETAIL_DATA;

  const DetailItem = ({ item }: { item: SubCategoryItem }) => (
    <View style={styles.detailItem}>
      <Image source={item.image} style={styles.detailImage} resizeMode='contain' />
      <Text style={styles.detailText} >{item.name}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContent}>
        <MasterSidebar
          data={MASTER_CATEGORIES}
          selectedId={selectedCategory.id}
          onSelectCategory={(item) => setSelectedCategory(item)}
        />
        <ScrollView
          style={styles.detailContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.containerDetailTilte}>
            <Text style={styles.detailTitle}>{selectedCategory.name}</Text>
            <TouchableOpacity>
              <ArrowRightIcon size={scaleHeight(16)} />
            </TouchableOpacity>
          </View>
          <View style={{ borderBottomWidth: scaleWidth(1), borderColor: '#919EAB32', width: scaleWidth(279), height: scaleHeight(12) }} />
          <View style={{ width: scaleWidth(279), }}>
            {detailSections.map((section) => (
              <View style={{ borderBottomWidth: scaleWidth(1), borderColor: '#919EAB32' }} key={section.title}>
                <View style={styles.titleHeaderCategory}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.buttonSeemoreText}>Xem thêm  </Text>
                    <DoubleArrowIcon size={scaleHeight(12)} />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={section.data}
                  renderItem={DetailItem}
                  keyExtractor={(item, index) => `${item.id}-${index}`}
                  numColumns={3}
                  scrollEnabled={false}
                />
              </View>
            ))}
          </View>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  container: { flex: 1, 
    backgroundColor: '#025FCA',
  },
  mainContent: {
    flexDirection: 'row',
    borderRadius: scaleWidth(12),
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: scaleWidth(12), borderTopRightRadius: scaleHeight(12), 
  },
  detailTitle: {
    fontSize: scaleHeight(16),
    fontWeight: '700',
    color: '#1C252E',
    fontFamily: 'Epilogue'
  },
  sectionTitle: {
    fontSize: scaleHeight(14),
    fontWeight: '700',
    color: '#1C252E',
    fontFamily: 'Epilogue'
  },
  detailItem: {
    width: scaleWidth(70),
    borderRadius: scaleHeight(12),
    marginInlineEnd: scaleWidth(34.5),
    marginBottom: 10,
  },
  detailImage: {
    width: scaleWidth(70),
    height: scaleHeight(70),
    borderRadius: scaleHeight(12),
  },
  detailText: {
    width: '92%',
    fontSize: scaleHeight(12),
    lineHeight: scaleHeight(16),
    color: '#1C252E',
    textAlign: 'center',
    fontWeight: '500',
    fontFamily: 'Epilogue'
  },
  buttonSeemoreText: {
    fontSize: scaleHeight(10),
    color: '#0373F3',
  },
  titleHeaderCategory: {
    width: '100%',
    flexDirection: 'row',
    height: scaleHeight(32),
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: scaleHeight(10),
  },
  containerDetailTilte: {
    marginTop: scaleHeight(12),
    width: scaleWidth(279),
    flexDirection: 'row',
    height: scaleHeight(32),
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});