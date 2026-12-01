import { createStackNavigator } from "@react-navigation/stack";
import SignInScreenComponent from "../screens/auth/SignInScreen";
import SignUpScreenComponent from "../screens/auth/SignUpScreen";

const Stack = createStackNavigator()

const AuthStackComponent = () => {
  return (
    <AuthStack />
  )
}

export default AuthStackComponent;

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen
        name="SignInScreen"
        component={SignInScreenComponent}
      />
      <Stack.Screen
        name="SignUpScreen"
        component={SignUpScreenComponent}
      />
    </Stack.Navigator>
  )
}
