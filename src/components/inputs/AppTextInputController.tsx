import { StyleSheet, View } from "react-native"
import {Controller} from 'react-hook-form'
import AppTextInputComponent from "./AppTextInput"
import { AppColors } from "../../styles/colors"
import AppTextComponent from "../texts/AppText"
import {vs, s} from 'react-native-size-matters'

const AppTextInputControllerComponent = ({control, name, rules, placeholder, secureTextEntry, keyboardType}) => {
  return (
    <AppTextInputController
      control={control}
      name={name}
      rules={rules}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
    />
  )
}
export default AppTextInputControllerComponent

const AppTextInputController = ({control, name, rules, placeholder, secureTextEntry, keyboardType}) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { onChange, value },
        fieldState: {error}
      }) => (

        <>
          <AppTextInputComponent
            value={value}
            onChangeText={onChange}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            style={error && styles.errorInput}
          />
          {error && <AppTextComponent style={styles.errorMessage}>{error.message}e</AppTextComponent>}
        </>

      )}
    />
  )
}

const styles = StyleSheet.create({
  errorInput: {
    borderColor: AppColors.accentColor1
  },
  errorMessage: {
    color: AppColors.redColor,
    fontSize: s(12),
    textAlign: 'left',
    marginBottom: vs(10),
    marginTop: vs(-5)
  }
})
