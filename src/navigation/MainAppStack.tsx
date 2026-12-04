import { createStackNavigator } from "@react-navigation/stack";
import AuthStackComponent from "./AuthStack";
import MainAppBottomTabsComponent from "./MainAppBottomTabs";
import { StyleSheet } from "react-native";
import { AppColors } from "../styles/colors";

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
      style={styles.container}
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="AuthStack" component={AuthStackComponent}/>
      <Stack.Screen name="MainAppBottomTabs" component={MainAppBottomTabsComponent}/>
    </Stack.Navigator>
  )
}

const styles = StyleSheet.create({
  container: {
     backgroundColor: AppColors.white
   }
 })
