import AppSaveViewComponent from "../../components/views/AppSaveView"
import { StyleSheet, Text, View } from "react-native"; // Removed Image
import { vs, s} from 'react-native-size-matters'
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
// Remove the IMAGES import
import AppTextInputComponent from "../../components/inputs/AppTextInput";
import { useState } from "react";
import AppTextComponent from "../../components/texts/AppText";
import AppButtonComponent from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";

// 1. Import your SVG component directly
import MavelloLogo from "../../assets/images/MavelloLogo";
import { useNavigation } from "@react-navigation/native";

const SignUpScreenComponent = () => {
  return (
    <SignUpScreen />
  )
}
export default SignUpScreenComponent;

const SignUpScreen = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const navigation = useNavigation()

  return (
    <AppSaveViewComponent style={styles.container}>
      {/* 2. Render the component directly and pass width/height */}
      <View style={styles.logoContainer}>
        <MavelloLogo width={s(300)} height={vs(120)} />
      </View>

      <AppTextComponent style={styles.appName}>An E-Commerce App</AppTextComponent>
      <AppTextInputComponent
        value={username}
        placeholder="Username"
        onChangeText={setUsername}
      />
      <AppTextInputComponent
        value={email}
        placeholder="Email"
        onChangeText={setEmail}
      />
      <AppTextInputComponent
        value={password}
        placeholder="Password"
        onChangeText={setPassword}
        secureTextEntry
      />
      <AppButtonComponent
        title="Create New Account"
        style={styles.loginButton}
        textColor={AppColors.white}
        onPress={() => { }}
      />
      <AppButtonComponent
        title="Go To Sign In"
        style={styles.signInButton}
        textColor={AppColors.accentColor1}
        onPress={() => navigation.navigate("SignInScreen")}
      />
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
  },
  logoContainer: {
    marginBottom: vs(30),
    alignItems: 'center',
    justifyContent: 'center',
    height: vs(100),
    width: s(200),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(15),
    color: AppColors.accentColor1
  },
  loginButton: {
    backgroundColor: AppColors.accentColor1,
    borderWidth: 1,
    // marginTop: vs(15),
    borderColor: AppColors.accentColor1,
  },
  signInButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.accentColor1,
  }
});
