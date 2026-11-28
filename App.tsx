import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppTextComponent from './src/components/texts/AppText';
import AppSaveViewComponent from './src/components/views/AppSaveView';

export default function App() {
  return (
    <AppSaveViewComponent style={styles.container}>
      <AppTextComponent variant='medium'>Hello World!</AppTextComponent>
      <AppTextComponent variant='bold'>Hello World!</AppTextComponent>
      <StatusBar style="auto" />
    </AppSaveViewComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
