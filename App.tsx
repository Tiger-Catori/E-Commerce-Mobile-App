import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import MainAppStackComponent from './src/navigation/MainAppStack';
import { useFonts } from 'expo-font';
import { store } from './src/store/store';

// Importing fonts from the new file
import { customFonts } from './src/styles/fonts';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';

export default function App() {

  // Pass the combined object directly
  const [fontsLoaded] = useFonts(customFonts);

  if (!fontsLoaded) {
    return <ActivityIndicator size={'large'}/>
  }

  return (
    <Provider store={store}>
      <StatusBar style="dark" />
      <NavigationContainer>
        <MainAppStackComponent />
      </NavigationContainer>
    </Provider>
  );

  // return (
  //   <SafeAreaProvider>
  //     <StatusBar style="dark" />
  //     <NavigationContainer>
  //       <MainAppStackComponent />
  //     </NavigationContainer>
  //   </SafeAreaProvider>
  // );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
