import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { s, vs } from "react-native-size-matters";
import { useTranslation } from "react-i18next";

import HomeScreenComponent from "../screens/home/HomeScreen";
import CartScreenComponent from "../screens/cart/CartScreen";
import ProfileScreenComponent from "../screens/profile/ProfileScreen";

import { AppColors } from "../styles/colors";
import { AppFonts } from "../styles/fonts";

const Tab = createBottomTabNavigator();

// Reusable custom tab label
const CustomTabLabel = ({ focused, color, label }) => {
  const { t } = useTranslation();

  return (
    <View style={styles.labelContainer}>
      <Text style={[styles.label, { color }]}>
        {t(label)}
      </Text>

      <View
        style={[
          styles.indicator,
          {
            backgroundColor: focused
              ? AppColors.accentColor1
              : "transparent",
          },
        ]}
      />
    </View>
  );
};

const MainAppBottomTabsComponent = () => {
  return (
    <MainAppBottomTabs />
  )
}
export default MainAppBottomTabsComponent;

const MainAppBottomTabs = () => {
  const insets = useSafeAreaInsets();

  const getTabBarStyle = (insets) => ({
    ...styles.tabBarStyle,
    height: vs(55) + insets.bottom,
    paddingBottom: Math.max(insets.bottom, vs(8)),
  });

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.accentColor1,
        tabBarInactiveTintColor: AppColors.medGray,
        tabBarStyle: getTabBarStyle(insets),
        tabBarShowLabel: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreenComponent}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          tabBarLabel: ({ focused, color }) => (
            <CustomTabLabel
              focused={focused}
              color={color}
              label="tab_home"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreenComponent}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size} color={color} />
          ),
          tabBarLabel: ({ focused, color }) => (
            <CustomTabLabel
              focused={focused}
              color={color}
              label="tab_cart"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreenComponent}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          tabBarLabel: ({ focused, color }) => (
            <CustomTabLabel
              focused={focused}
              color={color}
              label="tab_profile"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  labelContainer: {
    alignItems: "center",
  },

  label: {
    fontSize: s(12),
    fontFamily: AppFonts.MontserratMedium,
  },

  indicator: {
    height: 3,
    width: 100,
    marginTop: vs(4),
  },

  tabBarStyle: {
    backgroundColor: AppColors.white,
    paddingTop: vs(0),
    marginTop: vs(0),
    borderTopWidth: 0
  }
});
