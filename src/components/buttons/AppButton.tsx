
import { StyleSheet, TextStyle, TouchableOpacity, ViewStyle } from "react-native";
import { s, vs } from "react-native-size-matters";
import AppTextComponent from "../texts/AppText";
import { AppColors } from "../../styles/colors";

// Intermediate component
const AppButtonComponent = ({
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
  title: string;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle | ViewStyle[];
  styleTitle?: TextStyle | TextStyle[];
  disabled?: boolean;
}

// Actual button implementation
const AppButton = ({
  onPress,
  title,
  backgroundColor,
  textColor,
  style,
  styleTitle,
  disabled,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
      style={[
        styles.button,
        {
          backgroundColor: disabled
            ? AppColors.disabledGray
            : backgroundColor,
        },
        style,
      ]}
    >
      <AppTextComponent
        style={[
          styles.textTitle,
          { color: textColor },
          styleTitle,
        ]}
        variant="bold"
      >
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
    borderRadius: s(25),
    alignSelf: "center",
  },
  textTitle: {
    fontSize: s(16),
  },
});
