import { StyleSheet, View, Text, FlatList } from "react-native";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import EmptyCartComponent from "./EmptyCart";
import CartItemComponent from "../../components/cart/CartItem";
import TotalsViewComponent from "../../components/cart/TotalsView";
import { products } from "../../data/products";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppButtonComponent from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";
import {vs, s} from 'react-native-size-matters'
import { useNavigation } from "@react-navigation/native";
import {useDispatch, useSelector} from 'react-redux'
import { RootState } from "../../store/store";
import { removeItemFromCart } from "../../store/reducers/cartSlice";

const CartScreenComponent = () => {
  return (
    <CartScreen/>
  )
}
export default CartScreenComponent;

const CartScreen = () => {
  const navigation = useNavigation()
  const { items } = useSelector((state: RootState) => state.cartSlice)
  const dispatch = useDispatch()
  console.log(items)

  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent />
      {/*<EmptyCartComponent />*/}
      <View style={styles.viewStyle}>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => {
            return <CartItemComponent {...item} price={item.sum}
              onDecreasePress={() => dispatch(removeItemFromCart(item))}
            />
          }}
          showsVerticalScrollIndicator={false}
        />
        <TotalsViewComponent
          itemsPrice={500}
          orderTotal={520}
        />
        <AppButtonComponent
          title='Continue'
          style={styles.button}
          backgroundColor={AppColors.accentColor1}
          textColor={AppColors.white}
          onPress={() => navigation.navigate("CheckoutScreen")}
        />
      </View>
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  viewStyle: {
    paddingHorizontal: sharedPaddingHorizontal,
    flex: 1,
    marginBottom: vs(10)
  },
  button: {
    width: '80%',
    // borderWidth: s(1),
    // borderColor: AppColors.accentColor1
  },
})
