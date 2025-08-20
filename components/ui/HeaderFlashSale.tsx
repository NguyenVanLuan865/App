import DoubleArrowIcon from '@/assets/icon/DoubleArrowIcon';
import ThunerIcon from '@/assets/icon/Thunder';
import SlidingText from '@/components/ui/SlidingText';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextProps, TouchableOpacity, View } from 'react-native';

interface PulsingTextProps extends TextProps {
    value: string | number;
}
const padZero = (num: any) => num.toString().padStart(2, '0');
const HeaderFlashSale = () => {

    const [time, setTime] = useState(19 * 3600 + 25 * 60); // 19:25:00

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    const TEXT_HEIGHT = 60;

    return (
        <View style={{ justifyContent: 'center', alignItems: 'center', width: scaleWidth(393), marginTop: scaleWidth(20) }}>
            <View style={styles.container}>
                <View style={styles.leftContainer}>
                    <ThunerIcon size={scaleWidth(24)} />
                    <Text style={styles.title}>FLASH SALE</Text>
                    <View style={{ width: scaleWidth(110), height: scaleHeight(26), flexDirection: 'row' }}>
                        <LinearGradient
                            colors={['#FFFFFF', '#E53935']}
                            style={{ borderRadius: scaleWidth(2), width: scaleWidth(26), height: scaleHeight(26), justifyContent: 'center', alignItems: 'center' }}
                        >
                            <View style={styles.box}>                                <SlidingText value={padZero(hours)} style={styles.text} height={TEXT_HEIGHT} />
                            </View>
                        </LinearGradient>
                        <Text style={{ color: '#E53935', fontWeight: '900' }}> : </Text>
                        <LinearGradient
                            colors={['#FFFFFF', '#E53935']}
                            style={{ borderRadius: scaleWidth(2), width: scaleWidth(26), height: scaleHeight(26), justifyContent: 'center', alignItems: 'center' }}
                        >
                            <View style={styles.box}>                                <SlidingText value={padZero(minutes)} style={styles.text} height={TEXT_HEIGHT} />
                            </View>
                        </LinearGradient>
                        <Text style={{ color: '#E53935', fontWeight: '900' }}> : </Text>
                        <LinearGradient
                            colors={['#FFFFFF', '#E53935']}
                            style={{ borderRadius: scaleWidth(2), width: scaleWidth(26), height: scaleHeight(26), justifyContent: 'center', alignItems: 'center' }}
                        >
                            <View style={styles.box}>
                                <SlidingText value={padZero(seconds)} style={styles.text} height={TEXT_HEIGHT} />
                            </View>
                        </LinearGradient>
                    </View>
                </View>
                <TouchableOpacity style={{ flexDirection: 'row', width: scaleWidth(60), height: scaleHeight(12), alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={styles.seeMoreText}>Xem thêm</Text>
                    <View style={{ justifyContent: 'center', alignItems: 'center', width: scaleWidth(12), height: scaleHeight(12) }}>
                        <DoubleArrowIcon size={scaleHeight(12)} color={'#FF5630'} />
                    </View>
                </TouchableOpacity>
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
        justifyContent: 'space-between',
        width: scaleWidth(244),
    },
    title: {
        fontSize: scaleHeight(16),
        height: scaleHeight(24),
        fontWeight: '600',
        fontFamily: 'Epilogue',
        marginLeft: scaleWidth(5),
        marginTop: scaleHeight(5),
        color: '#1C252E',
    },
    seeMoreText: {
        fontSize: scaleHeight(8),
        fontWeight: '600',
        fontFamily: 'Epilogue',
        width: scaleWidth(44),
        height: scaleHeight(9),
        textAlign: 'center',
        lineHeight: scaleHeight(9),
        color: '#FF5630'
    },
    text: {
        fontSize: scaleHeight(14),
        color: '#FFFFFF',
        fontWeight: '500',
        width: scaleWidth(24), height: scaleHeight(24),
        textAlign: 'center',
        lineHeight: scaleHeight(24)
    },
    box: {
        width: scaleWidth(24),
        height: scaleHeight(24),
        borderRadius: scaleWidth(3),
        backgroundColor: '#E53935',
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default HeaderFlashSale;