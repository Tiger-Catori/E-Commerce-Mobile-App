
import React, { FC } from "react";
import {
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
} from "react-native";
import { s } from "react-native-size-matters";

// Intermediate component
const AppTextComponent: FC<AppTextProps> = ({
  children,
  style,
  onPress,
  variant = "medium",
  ...rest
}) => {
  return (
    <AppText
      children={children}
      style={style}
      onPress={onPress}
      variant={variant}
      {...rest}
    />
  );
};

export default AppTextComponent;

interface AppTextProps extends TextProps {
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
  variant?: "bold" | "medium";
}

// Actual text implementation
const AppText: FC<AppTextProps> = ({
  children,
  style,
  onPress,
  variant = "medium",
  ...rest
}) => {
  return (
    <Text
      {...rest}
      onPress={onPress}
      style={[styles[variant], style]}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  bold: {
    fontSize: s(18),
    color: "#000",
    fontWeight: "bold",
  },
  medium: {
    fontSize: s(16),
    color: "#000",
    fontWeight: "400",
  },
});
