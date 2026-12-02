import { StyleSheet, View, Text } from "react-native";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import {s} from 'react-native-size-matters'
import { AppFonts } from "../../styles/fonts";

const HomeScreenComponent = () => {
  return (
    <HomeScreen/>
  )
}
export default HomeScreenComponent;

const HomeScreen = () => {
  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent />
      <Text style={styles.heading}>HomeScreen</Text>
      <Text style={styles.body}>HomeScreen</Text>
      <Text style={styles.body}>HomeScreen</Text>
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 24,
    fontFamily: AppFonts.MontserratSemiBold, // Much safer!
  },
  body: {
    fontSize: 16,
    fontFamily: AppFonts.MontserratRegular,
  }
})
