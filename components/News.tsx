import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface News {
    id: string;
    title: string;
    date: string;
    source: ImageSourcePropType;
}

interface NewsCardProps {
    news: News;
    onPress: (news: News) => void;
}

const NewsCard = ({ news, onPress }: NewsCardProps) => {
    return (
        <TouchableOpacity style={styles.card} onPress={() => onPress(news)}>
            <Image
                source={news.source}
                style={styles.image}
            />
            <View style={styles.contentContainer}>
                <Text style={styles.title} numberOfLines={2}>
                    {news.title}
                </Text>
                <Text style={styles.date}>{news.date}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: scaleWidth(369),
        height: scaleWidth(88),
        backgroundColor: 'white',
        borderRadius: scaleHeight(8),
        marginVertical: scaleHeight(5),
        flexDirection: 'row',
        padding: scaleWidth(5),
        marginLeft: scaleWidth(12),
        marginBottom: scaleHeight(10),
    },
    image: {
        width: scaleWidth(120),
        height: scaleWidth(80),
        borderRadius: scaleHeight(8),
    },
    contentContainer: {
        flex: 1,
        marginLeft: scaleWidth(12),
        justifyContent: 'space-around'
    },
    title: {
        fontSize: scaleWidth(16),
        fontWeight: '500',
        color: '#1C252E',
        lineHeight: scaleWidth(24),
    },
    date: {
        fontSize: scaleWidth(12),
        color: '#024897',
        marginTop: 4,
        fontWeight: '400',
        lineHeight: scaleWidth(12),
    },
});

export default NewsCard;