import { Image, Pressable, StyleSheet, View } from "react-native"
import {s, vs} from "react-native-size-matters"
import AppTextComponent from "../texts/AppText"
import { AppColors } from "../../styles/colors"
import { AppFonts } from "../../styles/fonts"
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { FontAwesome } from "@expo/vector-icons"
import { FC } from "react"
import { useTranslation } from "react-i18next"

const CartItemComponent : FC<CartItemProps> = ({title, price, imageURL, qty, onDeletePress, onIncreasePress, onDecreasePress}) => {
  return (
    <CartItem
      title={title}
      price={price}
      imageURL={imageURL}
      qty={qty}
      onDeletePress={onDeletePress}
      onIncreasePress={onIncreasePress}
      onDecreasePress={onDecreasePress}
    />
  )
}
export default CartItemComponent

interface CartItemProps {
  title: string;
  price: string | number;
  imageURL: string;
  qty: number;
  onDeletePress: () => void;
  onIncreasePress: () => void;
  onDecreasePress: () => void;
}

const CartItem : FC<CartItemProps> = ({title, price, imageURL, qty, onDeletePress, onIncreasePress, onDecreasePress}) => {
  const {t} = useTranslation()

  return (
    <View style={styles.container}>
      {/* Image Container */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: imageURL }}
          style={styles.image}
        />
      </View>

      {/* Details Container */}
      <View style={styles.detailsContainer}>
        <AppTextComponent style={styles.textTitle}>{title}</AppTextComponent>
        <AppTextComponent style={styles.textPrice}>{t("totals_currency")}{price}</AppTextComponent>

        <View style={styles.qtyContainer}>
          <Pressable onPress={onIncreasePress} style={styles.iconButton}>
            <FontAwesome name="plus" size={s(10)} color={AppColors.primary}/>
          </Pressable>
          <AppTextComponent style={styles.textQty}>{qty}</AppTextComponent>
          <Pressable onPress={onDecreasePress} style={styles.iconButton}>
            <FontAwesome name="minus" size={s(10)} color={AppColors.primary}/>
          </Pressable>
        </View>
      </View>

      {/* Delete Button Container */}
      <View style={styles.deleteContainer}>
        <Pressable style={styles.deleteButton} onPress={onDeletePress}>
          <MaterialIcons name="delete-forever" size={s(20)} color={AppColors.redColor} />
          <AppTextComponent style={styles.deleteText}>{t("cart_delete_button")}</AppTextComponent>
        </Pressable>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: "100%",
    borderBottomWidth: s(1),
    paddingBottom: vs(4),
    borderColor: AppColors.blueGray
  },
  // Image Styles
  imageContainer: {
    flex: 1.8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    height: vs(80),
    width: s(80),
    borderRadius: s(5)
  },

  // Details Styles
  detailsContainer: {
    flex: 3.2,
  },
  textTitle: {
    fontSize: s(14),
    color: AppColors.primary,
    fontFamily: AppFonts.MontserratMedium,
    marginTop: vs(5)
  },
  textPrice: {
    fontSize: s(16),
    color: AppColors.primary,
    fontFamily: AppFonts.MontserratBold,
    marginVertical: vs(5)
  },

  // Delete Styles
  deleteContainer: {
    flex: 1.5,
    justifyContent: 'flex-end',
    paddingEnd: s(12)
  },
  deleteText: {
    marginLeft: s(3),
    fontFamily: AppFonts.MontserratMedium,
    color: AppColors.medGray,
    fontSize: s(12),
    marginTop: s(3)
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  qtyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: s(30),
    borderWidth: s(1),
    borderColor: AppColors.blueGray,
    flexDirection: 'row',
    paddingHorizontal: s(5),
    paddingVertical: vs(5),
    width: s(80)
  },
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.lightGray,
    padding: s(5),
    height: s(20),
    width: s(20),
    borderRadius: s(10)
  },
  textQty: {
    flex: 1,
    textAlign: 'center',
    color: AppColors.primary,
    fontFamily: AppFonts.MontserratMedium
  }
})
