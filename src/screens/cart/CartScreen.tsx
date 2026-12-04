import { StyleSheet, View, Text } from "react-native";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import EmptyCartComponent from "./EmptyCart";

const CartScreenComponent = () => {
  return (
    <CartScreen/>
  )
}
export default CartScreenComponent;

const CartScreen = () => {
  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent />
      <EmptyCartComponent />
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({

})
