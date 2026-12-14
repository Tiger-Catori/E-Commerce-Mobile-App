import AppSaveViewComponent from "../../components/views/AppSaveView"
import { Alert, StyleSheet, Text, View } from "react-native"; // Removed Image
import { vs, s} from 'react-native-size-matters'
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
// Remove the IMAGES import
import AppTextInputComponent from "../../components/inputs/AppTextInput";
import { useState } from "react";
import AppTextComponent from "../../components/texts/AppText";
import AppButtonComponent from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";

// Import SVG component directly
import MavelloLogo from "../../assets/images/MavelloLogo";
import { useNavigation } from "@react-navigation/native";

// 1. Form Controller Imports
import AppTextInputControllerComponent from "../../components/inputs/AppTextInputController";
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from "@hookform/resolvers/yup";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import {setUserData} from "../../store/reducers/userSlice"

// 2. Making Schema
const schema = yup.object({
  userName: yup.string()
    .required("Username is required")
    .min(5, "Your Username must be more than 5 characters"),
  email: yup.string()
    .email("Please enter a valid email")
    .required("Email is required"),
  password: yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters long")
})

// 3. Defining the type
type FormData = yup.InferType<typeof schema>;


const SignUpScreenComponent = () => {
  return (
    <SignUpScreen />
  )
}
export default SignUpScreenComponent;

const SignUpScreen = () => {
  // 4. init the useForm hook
  const { control, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(schema)
  })
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const onSignUpPress = async (data: FormData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password)
      Alert.alert("User Created");
      navigation.navigate("MainAppBottomTabs");

      const userDataObj = {
        uid: userCredential.user.uid
      }
      dispatch(setUserData(userDataObj))

      dispatch(setUserData(userDataObj))
    } catch (error: any) {
      let errorMessage = ""
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email is already in use."
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "The email address is invalid."
      } else if (error.code = "auth/weak-password") {
        errorMessage = "The password is too weak."
      } else {
        errorMessage = "An error occurred during sign-up."
      }
      showMessage({
        type: 'danger',
        message: errorMessage
      })
    }

  }

  return (
    <AppSaveViewComponent style={styles.container}>
      {/* Rendering the image directly and pass width/height */}
      <View style={styles.logoContainer}>
        <MavelloLogo width={s(300)} height={vs(120)} />
      </View>

      <AppTextComponent style={styles.appName}>An E-Commerce App</AppTextComponent>
      <AppTextInputControllerComponent<FormData>
        control={control}
        name="userName"
        placeholder="Username"
      />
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
        title="Create New Account"
        style={styles.loginButton}
        textColor={AppColors.white}
        onPress={handleSubmit(onSignUpPress)}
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
  signInButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.accentColor1,
  }
});
