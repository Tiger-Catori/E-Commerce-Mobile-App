import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import MainAppStackComponent from './src/navigation/MainAppStack';
import { useFonts } from 'expo-font';
import { store } from './src/store/store';
import { customFonts } from './src/styles/fonts';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import FlashMessage from 'react-native-flash-message';
import { s, vs} from 'react-native-size-matters'

// Match this to your Tab.Navigator tabBarStyle height
const TAB_BAR_HEIGHT = vs(0);

const Root = () => {
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <MainAppStackComponent />
      </NavigationContainer>

      {/* Sibling of NavigationContainer, rendered LAST so it stacks on top */}
      <FlashMessage
        position="bottom"
        style={{ marginBottom: TAB_BAR_HEIGHT + insets.bottom }}
      />
    </>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts(customFonts);

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <Root />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
