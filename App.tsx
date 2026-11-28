import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppTextComponent from './src/components/texts/AppText';
import AppSaveViewComponent from './src/components/views/AppSaveView';
import FlashMessage, { showMessage } from 'react-native-flash-message';
import AppButtonComponent from './src/components/buttons/AppButton';

export default function App() {

  // const showMessageFN = () => {
  // () => {
  //   showMessage({
  //     message: 'Hello World ^_^!',
  //     color: 'white',
  //     type: 'warning'
  //   }
  // }
  return (
    <AppSaveViewComponent style={styles.container}>
      <FlashMessage position={'top'}/>
      <AppButtonComponent
        title={'Show Message'}
        onPress={() => {
          showMessage({
            message: 'Hello World ^_^!',
            color: 'white',
            type: 'success'
          })
        }}
      />
      <AppTextComponent
        onPress={() => {
          showMessage({
            message: 'Hello World ^_^!',
            color: 'white',
            type: 'warning'
          })
        }}
        variant='bold'>Hello World!</AppTextComponent>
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
