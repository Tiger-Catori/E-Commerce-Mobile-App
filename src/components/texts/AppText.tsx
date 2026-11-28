import React, { FC } from "react";
import { StyleSheet, Text, TextProps, TextStyle } from "react-native"
import {s, vs} from 'react-native-size-matters'

const AppTextComponent: FC<AppTextProps> = ({children, style, variant="medium"}) => {
  return (
    <AppText
      children={children}
      style={style}
    />
  )
}
export default AppTextComponent;

interface AppTextProps extends TextProps {
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
  variant?: 'bold' | 'medium';
}

const AppText: FC<AppTextProps> = ({children, style, variant="medium", ...rest}) => {
  return (
    <Text
      {...rest}
      style={[styles[variant], style]}
    >
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  bold: {
    fontSize: s(18),
    color: '#000'
  },
  medium: {
    fontSize: s(16),
    color: '#000'
  }
})
