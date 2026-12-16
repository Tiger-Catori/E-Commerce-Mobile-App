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
import { addItemToCart, removeItemFromCart, removeProductFromCart } from "../../store/reducers/cartSlice";
import { shippingFees, taxes } from "../../constants/constants";
import { useTranslation } from "react-i18next";

const CartScreenComponent = () => {
  return (
    <CartScreen/>
  )
}
export default CartScreenComponent;

const CartScreen = () => {
  const navigation = useNavigation()
  const { t } = useTranslation()
  const { items } = useSelector((state: RootState) => state.cartSlice)
  const dispatch = useDispatch()
  const totalProductsPricesSum = items.reduce((acc, item) => acc + item.sum, 0)
  const orderTotal = Math.round((totalProductsPricesSum + taxes + shippingFees) * 100) / 100

  return (
    <AppSaveViewComponent>
      <HomeHeaderComponent />
      {
        items.length > 0 ? (
          <View style={styles.viewStyle}>
            <FlatList
              data={items}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({item}) => {
                return <CartItemComponent {...item} price={item.sum}
                  onIncreasePress={() => dispatch(addItemToCart(item))}
                  onDecreasePress={() => dispatch(removeItemFromCart(item))}
                  onDeletePress={() => dispatch(removeProductFromCart(item))}
                />
              }}
              showsVerticalScrollIndicator={false}
            />
            <TotalsViewComponent
              itemsPrice={totalProductsPricesSum}
              orderTotal={orderTotal}
            />
            <AppButtonComponent
              title={t("cart_continue_button")}
              style={styles.button}
              backgroundColor={AppColors.accentColor1}
              textColor={AppColors.white}
              onPress={() => navigation.navigate("CheckoutScreen")}
            />
          </View>
        ) : (
          <EmptyCartComponent />
        )
      }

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
