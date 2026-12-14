import AppSaveViewComponent from "../../components/views/AppSaveView"
import { StyleSheet, Text, View } from "react-native"; // Removed Image
import { vs, s} from 'react-native-size-matters'
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
// import AppTextInputComponent from "../../components/inputs/AppTextInput";
import { useState } from "react";
import AppTextComponent from "../../components/texts/AppText";
import AppButtonComponent from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";
// Importing the SVG component directly
import MavelloLogo from "../../assets/images/MavelloLogo";
import { useNavigation } from "@react-navigation/native";
import {showMessage} from 'react-native-flash-message'

// 1. Form Controller Imports
import AppTextInputControllerComponent from "../../components/inputs/AppTextInputController";
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";
import { signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "../../config/firebase"
import { useDispatch } from "react-redux";
import {setUserData} from "../../store/reducers/userSlice"

// 2. Making Schema
const schema = yup.object({
  email: yup.string()
    .email("Please enter a valid email")
    .required("Email is required"),
  password: yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters long")
})

// 3. Defining the type
type FormData = yup.InferType<typeof schema>;

const SignInScreenComponent = () => {
  return (
    <SignInScreen />
  )
}
export default SignInScreenComponent;

const SignInScreen = () => {
  // 4. init the useForm hook
  const { control, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(schema)
  })
  const navigation = useNavigation()

  const dispatch = useDispatch()

  const onLoginPress = async (data: FormData) => {
    console.log(data)
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      )
      navigation.navigate("MainAppBottomTabs")
      console.log(JSON.stringify(userCredential, null, 3))

      const userDataObj = {
        uid: userCredential.user.uid
      }
      dispatch(setUserData(userDataObj))

    } catch (error: any) {
      let errorMessage = ""
      console.log(error.code)
      if (error.code === "auth/user-not-found") {
        errorMessage = "User not found"
      } else if (error.code === "auth/invalid-credential") {
        errorMessage = "Wrong email or password"
      } else {
        errorMessage = "An error occurred during sign-in"
      }
      showMessage({
        type: 'danger',
        message: errorMessage
      })
    }
  };

  return (
    <AppSaveViewComponent style={styles.container}>
      {/* 2. Render the component directly and pass width/height */}
      <View style={styles.logoContainer}>
        <MavelloLogo width={s(300)} height={vs(120)} />
      </View>

      <AppTextComponent style={styles.appName}>An E-Commerce App</AppTextComponent>
      <AppTextInputControllerComponent<FormData>
        control={control}
        name="email"
        placeholder="Email"
        keyboardType="email-address"
      />
      <AppTextInputControllerComponent<FormData>
        control={control}
        name="password"
        placeholder="Password"
        secureTextEntry
      />
      <AppButtonComponent
        title="Login"
        style={styles.loginButton}
        textColor={AppColors.white}
        onPress={handleSubmit(onLoginPress)}
      />
      <AppButtonComponent
        title="Sign Up"
        style={styles.registerButton}
        textColor={AppColors.accentColor1}
        onPress={() => navigation.navigate("SignUpScreen")}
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
    marginTop: vs(60),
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
  registerButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.accentColor1,
  }
});
