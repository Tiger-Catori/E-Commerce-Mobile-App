import { createStackNavigator } from "@react-navigation/stack";
import AuthStackComponent from "./AuthStack";
import MainAppBottomTabsComponent from "./MainAppBottomTabs";
import { StyleSheet } from "react-native";
import { AppColors } from "../styles/colors";
import CheckoutScreenComponent from "../screens/cart/CheckoutScreen";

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
      <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabsComponent} />
      <Stack.Screen name="CheckoutScreen" options={{
        headerShown: true
      }} component={CheckoutScreenComponent}/>
    </Stack.Navigator>
  )
}

const styles = StyleSheet.create({
  container: {
     backgroundColor: AppColors.white
   }
 })
