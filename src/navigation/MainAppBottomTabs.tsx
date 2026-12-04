import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreenComponent from "../screens/home/HomeScreen";
import CartScreenComponent from "../screens/cart/CartScreen";
import ProfileScreenComponent from "../screens/profile/ProfileScreen";
import { AppColors } from "../styles/colors";
import { StyleSheet } from "react-native";
import { s, vs } from 'react-native-size-matters'
import {Ionicons} from "@expo/vector-icons"
import { IS_Android } from "../constants/constants";
import { AppFonts } from "../styles/fonts";

const Tab = createBottomTabNavigator()

const MainAppBottomTabsComponent = () => {
  return (
    <MainAppBottomTabs />
  )
}
export default MainAppBottomTabsComponent

const MainAppBottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.accentColor1,
        tabBarLabelStyle: styles.label,
        tabBarStyle: styles.tabBarStyle
      }}
    >
      <Tab.Screen name="Home" component={HomeScreenComponent}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          title: "Home"
        }}
      />
      <Tab.Screen name="Cart" component={CartScreenComponent}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size} color={color} />
          ),
          title: "Cart"
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreenComponent}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          title: "Profile"
        }}
      />
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  label: {
    marginTop: vs(-2),
    fontSize: s(12),
    fontFamily: AppFonts.MontserratMedium,
  },
  tabBarStyle: {
    backgroundColor: AppColors.white,
    paddingTop: vs(0),
    marginTop: vs(0)
  },
});
