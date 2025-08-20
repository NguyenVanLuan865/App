import DoubleArrowIcon from '@/assets/icon/DoubleArrowIcon';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TitledHeaderProps {
    title: string;
    icon: React.ReactNode;
    onSeeMore?: () => void;
    colors?: string;
}

const TitledHeader = ({ title, icon, onSeeMore , colors}: TitledHeaderProps) => {
    return (
        <View style={{ justifyContent: 'center', alignItems: 'center', width: scaleWidth(393), }}>
            <View style={styles.container}>
                <View style={styles.leftContainer}>
                    {icon}
                    <Text style={[styles.title,{color: colors ?? '#1C252E'}]}>{title}</Text>
                </View>
                {onSeeMore && (
                    <TouchableOpacity onPress={onSeeMore} style={{ flexDirection: 'row', width: scaleWidth(60), height: scaleHeight(12), alignItems: 'center', justifyContent: 'space-between'}}>
                        <Text style={[styles.seeMoreText,{color: colors ?? '#025FCA'}]}>Xem tất cả</Text>
                        <View style={{ justifyContent: 'center', alignItems: 'center', width: scaleWidth(12), height: scaleHeight(12) }}>
                            <DoubleArrowIcon size={scaleHeight(12)} color={colors ?? '#025FCA'}/>
                        </View>
                    </TouchableOpacity>
                )}
            </View>
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: scaleHeight(24),
        width: scaleWidth(369),
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: scaleHeight(16),
        height: scaleHeight(24),
        fontWeight: '600',
        fontFamily: 'Epilogue',
        marginLeft: scaleWidth(5),
        marginTop: scaleHeight(5),
    },
    seeMoreText: {
        fontSize: scaleHeight(8),
        fontWeight: '600',
        fontFamily: 'Epilogue',
        width: scaleWidth(44),
        height: scaleHeight(9),
        textAlign: 'center',
        lineHeight: scaleHeight(9),
    },
});

export default TitledHeader;