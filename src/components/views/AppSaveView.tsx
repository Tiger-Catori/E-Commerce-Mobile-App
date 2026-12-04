
import { StyleSheet, View, ViewStyle } from "react-native";
import { ReactNode, FC } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppColors } from "../../styles/colors";

interface AppSaveViewProps {
  children: ReactNode;
  style?: ViewStyle;
}

const AppSaveViewComponent: FC<AppSaveViewProps> = ({
  children,
  style,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingLeft: insets.left,
          paddingRight: insets.right
          // paddingBottom: insets.bottom
        },
      ]}
    >
      <View style={[styles.content, style]}>
        {children}
      </View>
    </View>
  );
};

export default AppSaveViewComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  content: {
    flex: 1,
  },
});
