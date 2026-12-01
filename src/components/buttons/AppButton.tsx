import { StyleSheet, TextStyle, TouchableOpacity, ViewStyle } from "react-native";
import { s, vs } from "react-native-size-matters";
import AppTextComponent from "../texts/AppText";
import { AppColors } from "../../styles/colors";
import { FC } from "react";

// Intermediate component
const AppButtonComponent: FC<AppButtonProps> = ({
  onPress,
  title,
  backgroundColor = AppColors.primary,
  textColor = AppColors.white,
  style,
  styleTitle,
  disabled = false,
}) => {
  return (
    <AppButton
      onPress={onPress}
      title={title}
      backgroundColor={backgroundColor}
      textColor={textColor}
      style={style}
      styleTitle={styleTitle}
      disabled={disabled}
    />
  );
};

export default AppButtonComponent;

interface AppButtonProps {
  onPress: () => void;
  title: string;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle | ViewStyle[];
  styleTitle?: TextStyle | TextStyle[];
  disabled?: boolean;
}

// Actual button implementation
const AppButton: React.FC<AppButtonProps> = ({
  onPress,
  title,
  backgroundColor = AppColors.primary,
  textColor = AppColors.white,
  style,
  styleTitle,
  disabled = false
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.button, { backgroundColor: disabled ? AppColors.disabledGray : backgroundColor }, style]}
      disabled={disabled}
    >
      <AppTextComponent style={[styles.textTitle, { color: textColor }, styleTitle]} variant="bold">
        {title}
      </AppTextComponent>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: vs(40),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: s(5),
    alignSelf: "center"
  },
  textTitle: {
    fontSize: s(16),
  },
});
