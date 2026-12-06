import { StyleSheet, TouchableOpacity, View } from "react-native"
import AppTextComponent from "../texts/AppText"
import { AppColors } from "../../styles/colors"
import {vs, s} from 'react-native-size-matters'
import { AppFonts } from "../../styles/fonts"
import { MaterialIcons } from "@expo/vector-icons"


const ProfileSectionButtonComponent = ({onPress, title}) => {
  return (
    <ProfileSectionButton
      onPress={onPress}
      title={title}
    />
  )
}
export default ProfileSectionButtonComponent

const ProfileSectionButton = ({onPress, title}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.textContainer}>
        <AppTextComponent style={styles.textTitle}>{title}</AppTextComponent>
      </View>
      <View>
        <MaterialIcons
          name="arrow-forward-ios"
          color={AppColors.black}
          size={s(14)}
        />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderBottomColor: AppColors.lightGray,
    paddingBottom: vs(10),
    marginTop: vs(14),
    flexDirection: 'row',
    borderBottomWidth: s(1),
    alignItems:'center'
  },
  textTitle: {
    fontSize: s(16),
    fontFamily: AppFonts.MontserratMedium,
    color: AppColors.primary
  },
  textContainer: {
    flex: 5,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginHorizontal: s(8)
  }
})
