import { View, StyleSheet } from 'react-native'
import {vs, s} from 'react-native-size-matters'
import AppTextComponent from '../../components/texts/AppText';
import { AppFonts } from '../../styles/fonts';
import { AppColors } from '../../styles/colors';
import AppButtonComponent from '../../components/buttons/AppButton';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

const EmptyCartComponent = () => {
  return <EmptyCart />
}
export default EmptyCartComponent;

const EmptyCart = () => {
  const navigation = useNavigation()
  const { t } = useTranslation()

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name='shopping-outline'
        size={s(100)}
        color={AppColors.accentColor1}
        style={styles.icon}
      />
      <AppTextComponent style={styles.title}>{t("empty_cart_title")}</AppTextComponent>
      <AppTextComponent style={styles.subtitle}>{t("empty_cart_subtitle")}</AppTextComponent>
      <AppButtonComponent
        title={t("start_shopping")}
        style={styles.button}
        backgroundColor={AppColors.accentColor1}
        textColor={AppColors.white}
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(20)
  },
  title: {
    fontSize: s(24),
    fontFamily: AppFonts.MontserratBold,
    color: AppColors.accentColor1,
    marginBottom: vs(10)
  },
  subtitle: {
    fontSize: s(16),
    fontFamily: AppFonts.MontserratMedium,
    color: AppColors.accentColor1,
    textAlign: 'center',
    marginBottom: vs(20)
  },
  button: {
    width: '80%',
    // borderWidth: s(1),
    // borderColor: AppColors.accentColor1
  },
  icon: {
    marginBottom: vs(20),
    opacity: 0.8
  }
})
