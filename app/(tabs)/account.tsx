// App.tsx

import React from 'react';
import {
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const App = (): React.JSX.Element => {
  return (
    <SafeAreaView style={styles.wrapper}>
      {/* StatusBar giúp tùy chỉnh thanh trạng thái của hệ thống */}
      <StatusBar barStyle={'dark-content'} backgroundColor={styles.wrapper.backgroundColor} />
      <View style={styles.container}>
        <Text style={styles.title}>Chào mừng đến với React Native! 👋</Text>
        <Text style={styles.subtitle}>
          Chỉnh sửa file <Text style={styles.code}>App.tsx</Text> để bắt đầu.
        </Text>
      </View>
    </SafeAreaView>
  );
};

// StyleSheet.create giúp tối ưu hóa và tổ chức style tốt hơn
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Một màu nền xám nhạt cho toàn bộ app
  },
  container: {
    flex: 1,
    justifyContent: 'center', // Căn giữa nội dung theo chiều dọc
    alignItems: 'center',    // Căn giữa nội dung theo chiều ngang
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  code: {
    fontFamily: 'monospace', // Font chữ cho code
    fontWeight: 'bold',
    color: '#D63230', // Màu đỏ để làm nổi bật tên file
    backgroundColor: '#EAEAEA',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
});

export default App;