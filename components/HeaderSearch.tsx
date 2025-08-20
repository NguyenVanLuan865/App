import BellIcon from '@/assets/icon/Bell';
import CameraIcon from '@/assets/icon/Camera';
import { scaleHeight, scaleWidth } from '@/constants/Dimension';
import { AntDesign, Feather } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';


const HeaderSearch = ({ showBackButton = false }) => {
    return (
        <SafeAreaView style={{ alignItems: 'center', backgroundColor: '#025FCA', }}>
            <View style={styles.header} />
            <View style={styles.container}>
                {showBackButton && (
                    <TouchableOpacity
                        style={styles.backButton}
                    >
                        <AntDesign name='left' color="#FFFFFF" size={scaleHeight(30)} />
                    </TouchableOpacity>
                )}
                <View style={[styles.viewSearch, showBackButton && styles.showBackButton]}>
                    <Feather name="search" size={scaleHeight(20)} color="#11161bff" />
                    <TextInput
                        placeholder="Tìm kiếm sản phẩm"
                        style={[styles.textInput, showBackButton && styles.textshowBackButton]}
                        placeholderTextColor={'#919EAB'}
                    />
                    <CameraIcon color="#013065" size={scaleHeight(20)} />
                </View>
                <TouchableOpacity style={styles.button}>
                    <BellIcon color="#FFFFFF" size={scaleHeight(25)} />
                    <View style={styles.activeNotification} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        height: scaleHeight(52),
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#025FCA',
        width: scaleWidth(369),
        alignItems: 'flex-start'
    },
    header: {
        height: scaleHeight(40),
        backgroundColor: '#025FCA',
    },
    viewSearch: {
        height: scaleHeight(36),
        width: scaleWidth(317),
        backgroundColor: '#FFFFFF',
        borderRadius: scaleHeight(317),
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
    },
    textInput: {
        width: scaleWidth(235),
        marginLeft: scaleWidth(10),
        lineHeight: scaleHeight(20),
        fontSize: scaleHeight(14),
        fontFamily: 'Epilogue',
    },
    button: {
        height: scaleHeight(40),
        width: scaleWidth(40),
        justifyContent: 'center',
        alignItems: 'center'
    },
    activeNotification: {
        height: scaleHeight(10),
        width: scaleHeight(10),
        backgroundColor: '#FF5630',
        borderRadius: 10,
        borderColor: '#025FCA',
        borderWidth: scaleHeight(1),
        position: 'absolute',
        right: scaleHeight(10),
        top: scaleHeight(5)
    },
    showBackButton: {
        height: scaleHeight(36),
        width: scaleWidth(273),
        backgroundColor: '#FFFFFF',
        borderRadius: scaleHeight(317),
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
    },
    backButton: {
        height: scaleHeight(40),
        width: scaleWidth(32),
        justifyContent: 'center',
    },
    textshowBackButton: {
        width: scaleWidth(191),
        marginLeft: scaleWidth(10),
        lineHeight: scaleHeight(20),
        fontSize: scaleHeight(14),
        fontFamily: 'Epilogue',
    }
});

export default HeaderSearch;