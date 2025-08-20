import CategoryScreen from '@/components/CategoryScreen';
import HeaderSearch from '@/components/HeaderSearch';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function HomeScreen() {

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
        <HeaderSearch/>
        <CategoryScreen />

    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({

});
