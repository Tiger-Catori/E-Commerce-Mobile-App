import { StyleSheet, View, Text } from "react-native";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import HomeHeaderComponent from "../../components/headers/HomeHeader";

const ProfileScreenComponent = () => {
  return (
    <ProfileScreen/>
  )
}
export default ProfileScreenComponent;

const ProfileScreen = () => {
  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent/>
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({

})
