import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { AppColors } from "../../styles/colors";
import {s, vs} from 'react-native-size-matters'
import AppTextComponent from "../texts/AppText";
import { AppFonts } from "../../styles/fonts";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles } from "../../styles/sharedStyles";
import { FC } from "react";
import { useTranslation } from "react-i18next";

const ProductCardComponent :FC<ProductCardsProps> = ({onAddToCartPress, imageURL, title, price}) => {
  return (
    <ProductCard
      onAddToCartPress={onAddToCartPress}
      imageURL={imageURL}
      title={title}
      price={price}
    />
  )
}
export default ProductCardComponent;

interface ProductCardsProps {
  onAddToCartPress: () => void;
  title: string;
  price: number;
  imageURL: string;
}

const ProductCard :FC<ProductCardsProps> = ({onAddToCartPress, imageURL, title, price}) => {
  const {t} = useTranslation()

  return (
    <View style={styles.container}>
      {/* Add To CartButton */}
      <TouchableOpacity style={styles.addToCartButton} onPress={onAddToCartPress}>
        <Ionicons name='cart' size={s(15)} color={AppColors.white}/>
      </TouchableOpacity>

      {/* Image UI */}
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={{uri: imageURL}} />
      </View>

      {/* Details */}
      <View style={styles.detailsContainer}>
        <AppTextComponent style={styles.titleText}>{title}</AppTextComponent>
        <AppTextComponent style={styles.priceText}>{t("totals_currency")}{price}</AppTextComponent>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: s(160),
    height: vs(190),
    backgroundColor: AppColors.white,
    borderRadius: s(8),
    ...commonStyles.shadow,
  },
  imageContainer: {
    overflow: 'hidden',
    borderTopLeftRadius: s(10),
    borderTopRightRadius: s(10),
    height: vs(130),
    width: '100%'
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: 'contain'
  },
  detailsContainer: {
    flex: 1,
    paddingTop: vs(8),
    paddingBottom: vs(15),
    paddingHorizontal: s(10),
  },
  titleText: {
    fontSize: s(12),
    fontFamily: AppFonts.MontserratMedium,
    color: AppColors.primary
  },
  priceText: {
    fontSize: s(14),
    fontFamily: AppFonts.MontserratSemiBold,
    color: AppColors.primary,
    marginTop: vs(3)
  },
  addToCartButton: {
    height: vs(28),
    width: s(28),
    position: 'absolute',
    left: 5,
    top: 5,
    borderRadius: s(14),
    backgroundColor: AppColors.accentColor1,
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
