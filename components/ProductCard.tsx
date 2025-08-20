import FlameIcon from '@/assets/icon/FlameIcon';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomSlider from './Slider';
import { Product } from './type';
interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
    const [progress, setProgress] = useState(30);
    const formatPrice = (price: number) => {
        return price.toLocaleString('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).replace('₫', 'đ');
    };

    const newPrice = product.price * (100 - product.discount) / 100;
    return (
        <TouchableOpacity style={styles.card}>
            <View style={styles.imageContainer}>
                <Image source={require('@/assets/images/Product.png')} style={styles.image} />
            </View>
            <View style={styles.infoContainer}>
                {product.stockCount !== undefined && (
                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#FFD666', '#FFAB00']} style={styles.linearGradient}>
                        <FlameIcon size={scaleWidth(10)} />
                        <Text style={styles.stockCountText}>
                            Chỉ còn {product.stockCount} sản phẩm
                        </Text>
                    </LinearGradient>
                )}
                <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.newprice} >{formatPrice(newPrice)}</Text>
                <View style={{ flexDirection: 'row', height: scaleHeight(22), width: scaleWidth(77), alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={styles.price}>{formatPrice(product.price)}</Text>
                    <Text style={styles.discount}>-{product.discount}%</Text>
                </View>
                {product.soldCount !== undefined && (
                    <View style={{}}>
                        <CustomSlider
                            value={progress}
                            onValueChange={setProgress}
                        />
                        <Text style={styles.soldCounttext}>Đã bán {product.soldCount} sản phẩm</Text>
                    </View>
                )}
                <TouchableOpacity
                    style={styles.addButton}
                >
                    <Text style={styles.textButton}>Mua ngay</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};


const styles = StyleSheet.create({
    card: {
        width: scaleWidth(148),
        backgroundColor: 'white',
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

    },
    imageContainer: {
        height: scaleHeight(148),
        width: scaleWidth(148),
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        height: scaleHeight(132),
        width: scaleWidth(132),
        aspectRatio: 1,
    },
    infoContainer: {
        width: scaleWidth(148),
        alignItems: 'stretch',
        paddingLeft: scaleWidth(8),
        gap: scaleWidth(8),
        paddingBottom: scaleWidth(8),
    },
    name: {
        fontSize: scaleHeight(14),
        fontWeight: '600',
        color: '#1C252E',
        height: scaleHeight(37),
        width: scaleWidth(132),
        fontFamily: 'Epilogue',
        lineHeight: scaleHeight(18),
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
    },
    price: {
        fontSize: scaleHeight(10),
        fontWeight: '400',
        color: '#919EAB',
        textDecorationLine: 'line-through',
        height: scaleHeight(11),
        textAlign: 'center',
        lineHeight: scaleHeight(11),
    },
    discount: {
        fontSize: scaleHeight(10),
        fontWeight: '600',
        color: '#B71D18',
        height: scaleHeight(22),
        width: scaleWidth(24),
        textAlign: 'center',
        lineHeight: scaleHeight(22),
    },
    addButton: {
        backgroundColor: '#E6F1FF',
        borderRadius: scaleHeight(4),
        height: scaleHeight(24),
        width: scaleWidth(132),
        justifyContent: 'center',
        alignItems: 'center',
    },
    linearGradient: {
        height: scaleHeight(16),
        width: scaleWidth(97.5),
        borderRadius: scaleHeight(999),
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    stockCountText: {
        fontSize: scaleHeight(8),
        color: '#7A0916',
        fontFamily: 'Epilogue'
    },
    textButton: {
        fontSize: scaleHeight(12),
        color: '#025FCA',
        fontFamily: 'Epilogue',
        fontWeight: 'bold',
    },
    newprice: {
        fontSize: scaleHeight(14),
        fontWeight: '600',
        color: '#B71D18',
    },
    soldCounttext: {
        fontSize: scaleHeight(10),
        color: '#454F5B',
        fontFamily: 'Epilogue',
        fontWeight: '400',
    },
    thumb: {
        height: scaleHeight(18),
        width: scaleWidth(18),
    }
});

export default ProductCard;