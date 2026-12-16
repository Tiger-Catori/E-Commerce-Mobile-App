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
import i18n from './src/localization/i18n';
import { I18nextProvider } from 'react-i18next';

// Match this to your Tab.Navigator tabBarStyle height
// const TAB_BAR_HEIGHT = vs(0);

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
        position="top"
        style={{ marginTop: insets.top }}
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
      <I18nextProvider i18n={i18n}>
        <SafeAreaProvider>
          <Root />
        </SafeAreaProvider>
      </I18nextProvider>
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
