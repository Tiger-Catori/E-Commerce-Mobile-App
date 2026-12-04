import { View, Text, StyleSheet, Image } from "react-native"
import { AppColors } from "../../styles/colors"
import {vs, s} from 'react-native-size-matters'
import MavelloLogo from "../../assets/images/MavelloLogo"

const HomeHeaderComponent = () => {
  return <HomeHeader />
}
export default HomeHeaderComponent

const HomeHeader = () => {
  return (
    <View style={styles.container}>
      <MavelloLogo width={s(120)} height={s(60)} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: s(-35),
    backgroundColor: AppColors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: vs(10),
    borderTopWidth: vs(1),
    borderBottomWidth: vs(1),
    borderTopColor: AppColors.accentColor1,
    borderBottomColor: AppColors.accentColor1,
    // marginBottom: vs(10)
  },
  logo: {
    height: vs(40),
    width: s(40),
    tintColor: AppColors.white
  }
})
