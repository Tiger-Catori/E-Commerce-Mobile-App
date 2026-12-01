import { StyleSheet, Text, View } from 'react-native';
import FlashMessage, { showMessage } from 'react-native-flash-message';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SignInScreenComponent from './src/screens/auth/SignInScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      {/*<FlashMessage position={"top"}/>*/}
      <SignInScreenComponent />
    </SafeAreaProvider>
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
