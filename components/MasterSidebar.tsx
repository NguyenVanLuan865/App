import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MasterCategoryItem } from './type';

interface MasterSidebarProps {
    data: MasterCategoryItem[];
    selectedId: string;
    onSelectCategory: (item: MasterCategoryItem) => void;
}
const ITEM_HEIGHT = scaleHeight(116);

const MasterSidebar = ({ data, selectedId, onSelectCategory }: MasterSidebarProps) => {

    const renderItem = ({ item, index }: { item: MasterCategoryItem; index: number }) => {
        const selectedIndex = data.findIndex(i => i.id === selectedId);
        const isActive = item.id === selectedId;
        const isAboveActive = index === selectedIndex - 1;
        const isBelowActive = index === selectedIndex + 1;

        const itemStyle = [
            styles.masterItem,
            isActive && styles.masterItemActive,
            isAboveActive && styles.itemAboveActive,
            isBelowActive && styles.itemBelowActive,
        ];
        const itembuttonStyle = [
            isActive && styles.masterItemButtonActive,
            isAboveActive && styles.itemAboveButtonActive,
            isBelowActive && styles.itemBelowButtonActive,
        ];

        return (
            <TouchableOpacity style={[itembuttonStyle, { height: scaleHeight(116), justifyContent: 'center', alignItems: 'center' }]} onPress={() => onSelectCategory(item)}>
                <View style={[itemStyle, {}]}>
                    <Image source={require('@/assets/images/Sidebar.png')} style={styles.imgBox} />
                    <Text style={[styles.masterText, isActive && styles.masterTextActive]}>{item.name}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                extraData={selectedId}
                contentContainerStyle={{    borderTopRightRadius: scaleHeight(12),}}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: scaleWidth(90),
        flexDirection: 'row',
        backgroundColor: 'white',
        position: 'relative',
        borderTopRightRadius: scaleHeight(12),
    },
    sidebar: {
        width: scaleWidth(90),
    },
    detailView: {
        flex: 1,
        backgroundColor: '#F0F5FA',
    },
    masterItem: {
        height: scaleHeight(116),
        width: '100%',
        backgroundColor: '#E6F1FF',
        borderColor: '#E6F1FF',
    },
    masterItemActive: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: scaleHeight(12),
        borderBottomLeftRadius: scaleHeight(12),
        borderLeftWidth: 0,
    },
    itemAboveActive: {
        borderBottomRightRadius: scaleHeight(12),
        borderBottomWidth: 0,
    },
    itemBelowActive: {
        borderTopRightRadius: scaleHeight(12),
        borderTopWidth: 0,
    },
    masterText: {
        fontSize: scaleHeight(12),
        color: '#1C252E',
        lineHeight: scaleHeight(16),
        fontWeight: '600',
        width: scaleWidth(60),
        marginLeft: scaleWidth(10),
        fontFamily: 'Epilogue'
    },
    masterTextActive: {
        fontWeight: 'bold',
        color: '#025FCA',
    },
    masterItemButtonActive: {
        backgroundColor: '#E6F1FF',
    },
    itemAboveButtonActive: {
        backgroundColor: '#FFFFFF',
    },
    itemBelowButtonActive: {
        backgroundColor: '#FFFFFF',
    },
    imgBox: {
        height: scaleHeight(40),
        width: scaleWidth(40),
        borderRadius: scaleHeight(8),
        marginTop: scaleHeight(10),
        marginLeft: scaleWidth(10),
    }
});

export default MasterSidebar;