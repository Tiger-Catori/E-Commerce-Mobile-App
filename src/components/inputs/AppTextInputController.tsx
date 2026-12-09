import { StyleSheet, View } from "react-native"
import {Control, Controller, FieldValues, Path} from 'react-hook-form'
import AppTextInputComponent from "./AppTextInput"
import { AppColors } from "../../styles/colors"
import AppTextComponent from "../texts/AppText"
import {vs, s} from 'react-native-size-matters'

const AppTextInputControllerComponent = <T extends FieldValues>({control, name, rules, placeholder, secureTextEntry, keyboardType} : AppTextInputControllerProps<T>) => {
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

interface AppTextInputControllerProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  rules?: object;
  placeholder: string;
  secureTextEntry ?: boolean;
  keyboardType?: 'default' | "email-address" | "numeric";
}

const AppTextInputController = <T extends FieldValues>({
  control,
  name,
  rules,
  placeholder,
  secureTextEntry,
  keyboardType
}: AppTextInputControllerProps<T>) => {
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
          {error && <AppTextComponent style={styles.errorMessage}>{error.message}</AppTextComponent>}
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
    alignSelf: 'stretch',   // ← overrides parent's alignItems: 'center'
    width: '100%',          // ← extra safety
    marginBottom: vs(10),
    marginTop: vs(-5)
  }
})
