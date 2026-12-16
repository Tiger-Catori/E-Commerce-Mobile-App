import React, { FC } from "react";
import { View, StyleSheet } from "react-native";
import { AppColors } from "../../styles/colors";
import AppText from "../texts/AppText";
import { commonStyles } from "../../styles/sharedStyles";
import { s, vs } from "react-native-size-matters";
import AppTextComponent from "../texts/AppText";
import { AppFonts } from "../../styles/fonts";
import { useTranslation } from "react-i18next";

interface OrderItemProps {
  date: string;
  style?: object;
  totalAmount: number;
  totalPrice: string;
}

const OrderItemComponent: FC<OrderItemProps> = ({date, style, totalAmount, totalPrice}) => {
  return (
    <OrderItem
      date={date}
      style={style}
      totalAmount={totalAmount}
      totalPrice={totalPrice}
    />
  )
}
export default OrderItemComponent;

const OrderItem: FC<OrderItemProps> = ({
  date,
  style,
  totalAmount,
  totalPrice,
}) => {
  const {t} = useTranslation()

  return (
    <View style={[styles.container, style]}>
      <AppText style={styles.title}>{t("order_details_title")}</AppText>
      <View style={styles.divider} />
      <View style={styles.summaryContainer}>
        <View>
          <AppTextComponent>{t("order_total_price")} {totalPrice}</AppTextComponent>
          <AppTextComponent>{t("order_date")} {date}</AppTextComponent>
        </View>
        <View style={styles.amountContainer}>
          <AppTextComponent style={styles.totalAmount}>
            {t("totals_currency")}{Math.round(totalAmount).toFixed(2)}
          </AppTextComponent>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...commonStyles.shadow,
    backgroundColor: AppColors.white,
    borderRadius: s(10),
    padding: s(15)
  },
  title: {
    textTransform: "uppercase",
    fontSize: s(18),
    marginBottom: s(5),
    fontFamily: AppFonts.MontserratMedium,
    color: AppColors.primary,
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: AppColors.primary,
  },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: vs(10),
  },
  amountContainer: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  totalAmount: {
    color: AppColors.secondaryColor,
    fontFamily: AppFonts.MontserratMedium
  },
  date: {
    color: AppColors.secondaryColor,
  },
});
