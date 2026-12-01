import { StyleSheet, TextInput, TextStyle } from "react-native"
import {vs, s} from 'react-native-size-matters'
import { AppColors } from "../../styles/colors"
import { FC } from "react";

interface AppTextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | "email-address" | "numeric";
  style?: TextStyle
}

const AppTextInputComponent: FC<AppTextInputProps> = ({ value, onChangeText, placeholder, secureTextEntry, keyboardType, style }) => {
  return (
    <AppTextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      style={style}
    />
  )
}
export default AppTextInputComponent

const AppTextInput: FC<AppTextInputProps> = ({ value, onChangeText, placeholder, secureTextEntry, keyboardType, style }) => {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      style={[styles.input, style]}
    />
  )
}

const styles = StyleSheet.create({
  input: {
    height: vs(50),
    borderRadius: s(5),
    borderWidth: s(1),
    borderColor: AppColors.accentColor1,
    paddingHorizontal: s(15),
    fontSize: s(16),
    backgroundColor: AppColors.white,
    width: '100%',
    marginBottom: vs(10)
  }
})
