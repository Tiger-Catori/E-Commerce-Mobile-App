import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreenComponent from "../screens/home/HomeScreen";
import CartScreenComponent from "../screens/cart/CartScreen";
import ProfileScreenComponent from "../screens/profile/ProfileScreen";

const Tab = createBottomTabNavigator()

const MainAppBottomTabsComponent = () => {
  return (
    <MainAppBottomTabs />
  )
}
export default MainAppBottomTabsComponent

const MainAppBottomTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreenComponent} />
      <Tab.Screen name="Cart" component={CartScreenComponent} />
      <Tab.Screen name="Profile" component={ProfileScreenComponent}/>
    </Tab.Navigator>
  )
}
