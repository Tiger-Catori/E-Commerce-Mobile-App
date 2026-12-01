import { StyleSheet, View, Text } from "react-native";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import AppSaveViewComponent from "../../components/views/AppSaveView";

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
      <Text>HomeScreen</Text>
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({

})
