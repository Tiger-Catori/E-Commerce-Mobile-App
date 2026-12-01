import { StyleSheet, Text, View } from 'react-native';
import FlashMessage, { showMessage } from 'react-native-flash-message';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SignInScreenComponent from './src/screens/auth/SignInScreen';
import SignUpScreenComponent from './src/screens/auth/SignUpScreen';
import AuthStackComponent from './src/navigation/AuthStack';
import { NavigationContainer } from '@react-navigation/native';
import MainAppStackComponent from './src/navigation/MainAppStack';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <MainAppStackComponent/>
      </NavigationContainer>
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
