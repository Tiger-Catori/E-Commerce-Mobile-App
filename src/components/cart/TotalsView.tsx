import { StyleSheet, View } from "react-native"
import {s, vs} from 'react-native-size-matters'
import AppTextComponent from "../texts/AppText"
import { AppColors } from "../../styles/colors"
import { FC } from "react"
import { shippingFees, taxes } from "../../constants/constants"
import { AppFonts } from "../../styles/fonts"
import { useTranslation } from "react-i18next"

const TotalsViewComponent : FC<TotalsViewProps> = ({itemsPrice, orderTotal}) => {
  return (
    <TotalsView
      itemsPrice={itemsPrice}
      orderTotal={orderTotal}
    />
  )
}
export default TotalsViewComponent

interface TotalsViewProps {
  itemsPrice: number;
  orderTotal: number
}

const TotalsView : FC<TotalsViewProps> = ({itemsPrice, orderTotal}) => {
  const {t} = useTranslation()

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <AppTextComponent style={styles.textTitle}>{t("totals_items_price")}</AppTextComponent>
        <AppTextComponent style={styles.textPrice}>{t("totals_currency")}{itemsPrice}</AppTextComponent>
      </View>
      <View style={styles.row}>
        <AppTextComponent style={styles.textTitle}>{t("totals_taxes")}</AppTextComponent>
        <AppTextComponent style={styles.textPrice}>{t("totals_currency")}{itemsPrice * taxes}</AppTextComponent>
      </View>
      <View style={styles.row}>
        <AppTextComponent style={styles.textTitle}>{t("totals_shipping_fee")}</AppTextComponent>
        <AppTextComponent style={styles.textPrice}>{t("totals_currency")}{itemsPrice * shippingFees}</AppTextComponent>
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <AppTextComponent style={styles.textTitle}>{t("totals_order_total")}</AppTextComponent>
        <AppTextComponent style={styles.textPrice}>{t("totals_currency")}{orderTotal}</AppTextComponent>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: vs(3)
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: vs(10)
  },
  textTitle: {
    flex: 1,
    fontSize: s(16),
    fontFamily: AppFonts.MontserratMedium
  },
  textPrice: {
    fontSize: s(16),
    color: AppColors.primary,
    fontFamily: AppFonts.MontserratMedium
  },
  separator: {
    height: vs(1),
    width: '100%',
    backgroundColor: AppColors.blueGray,
    marginVertical: vs(5)
  }
})
