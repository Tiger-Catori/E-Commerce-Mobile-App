import { createStackNavigator } from "@react-navigation/stack";
import AuthStackComponent from "./AuthStack";
import MainAppBottomTabsComponent from "./MainAppBottomTabs";

const Stack = createStackNavigator()

const MainAppStackComponent = () => {
  return (
    <MainAppStack />
  )
}
export default MainAppStackComponent

const MainAppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="AuthStack" component={AuthStackComponent}/>
      <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabsComponent}/>
    </Stack.Navigator>
  )
}
