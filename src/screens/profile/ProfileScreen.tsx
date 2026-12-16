import { StyleSheet, View, Text } from "react-native";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import ProfileSectionButtonComponent from "../../components/buttons/ProfileSectionButton";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppTextComponent from "../../components/texts/AppText";
import {vs, s} from 'react-native-size-matters'
import { AppFonts } from "../../styles/fonts";
import { useNavigation } from "@react-navigation/native";
import { SheetManager } from "react-native-actions-sheet";
import LanguageBottomSheetComponent from "../../components/language/LanguageBottomSheet";

const ProfileScreenComponent = () => {
  return (
    <ProfileScreen/>
  )
}
export default ProfileScreenComponent;

const ProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent />

      <View style={styles.profileView}>
        <ProfileSectionButtonComponent
          title={"My Orders"}
          onPress={() => navigation.navigate("MyOrdersScreen")}
        />
        <ProfileSectionButtonComponent
          title={"Language"}
          onPress={() => SheetManager.show("LANG_SHEET")}
        />
        {/*<LanguageBottomSheetComponent />*/}
        <ProfileSectionButtonComponent
          title={"Logout"}
        />
      </View>
      <LanguageBottomSheetComponent />
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  profileView: {
    paddingHorizontal: sharedPaddingHorizontal
  },
  profileText: {
    fontSize: s(18),
    marginTop: vs(10),
    fontFamily: AppFonts.MontserratMedium
  }
})
