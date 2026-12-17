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
import { useTranslation } from "react-i18next";

const SignInScreenComponent = () => {
  return (
    <SignInScreen />
  )
}
export default SignInScreenComponent;

const SignInScreen = () => {
  const {t} = useTranslation()

  // 2. Making Schema
  const schema = yup.object({
    email: yup.string()
      .email(t("sign_in_email_invalid"))
      .required(t("sign_in_email_required")),
    password: yup.string()
      .required(t("sign_in_password_required"))
      .min(6, t("sign_in_password_min_length"))
  })

  // 3. Defining the type
  type FormData = yup.InferType<typeof schema>;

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
        errorMessage = t("sign_in_error_user_not_found")
      } else if (error.code === "auth/invalid-credential") {
        errorMessage = t("sign_in_error_invalid_credential")
      } else {
        errorMessage = t("sign_in_error_default")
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

      <AppTextComponent style={styles.appName}>{t("app_tagline")}</AppTextComponent>
      <AppTextInputControllerComponent<FormData>
        control={control}
        name="email"
        placeholder={t("sign_in_email_placeholder")}
        keyboardType="email-address"
      />
      <AppTextInputControllerComponent<FormData>
        control={control}
        name="password"
        placeholder={t("sign_in_password_placeholder")}
        secureTextEntry
      />
      <AppButtonComponent
        title={t("sign_in_login_button")}
        style={styles.loginButton}
        textColor={AppColors.white}
        onPress={handleSubmit(onLoginPress)}
      />
      <AppButtonComponent
        title={t("sign_in_signup_button")}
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
    color: AppColors.accentColor1,
    textAlign: 'center'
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
