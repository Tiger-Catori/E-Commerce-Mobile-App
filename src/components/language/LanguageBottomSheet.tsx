import { ScrollView, StyleSheet, View } from "react-native"
import ActionSheet, { SheetManager } from 'react-native-actions-sheet'
import AppTextComponent from "../texts/AppText"
import AppButtonComponent from "../buttons/AppButton"
import { AppColors } from "../../styles/colors"
import { s, vs } from 'react-native-size-matters'
import RadioWithTitleComponent from "../inputs/RadioWithTitle"
import { languagesArr } from "../../localization/languagesList"
import { useState } from "react"
import i18n from "../../localization/i18n"
import { useTranslation } from "react-i18next"

const LanguageBottomSheetComponent = () => {
  return <LanguageBottomSheet />
}
export default LanguageBottomSheetComponent

const LanguageBottomSheet = () => {
  const [selectedLang, setSelectedLang] = useState(i18n.language)
  const { t } = useTranslation()

  const onLanguagePress = (code: string) => {
    setSelectedLang(code)
  }

  const handleConfirm = () => {
    SheetManager.hide("LANG_SHEET")
    i18n.changeLanguage(selectedLang)
  }

  return (
    <ActionSheet id='LANG_SHEET'>
      <View style={styles.wrapper}>
        {/* Fixed heading */}
        <AppTextComponent style={styles.heading}>
          {t("change_language")}
        </AppTextComponent>

        {/* Scrollable list — flex:1 makes it take remaining space and stop before the button */}
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {languagesArr.map((lang) => (
            <RadioWithTitleComponent
              key={lang.code}
              title={lang.label}
              selected={selectedLang === lang.code}
              onPress={() => onLanguagePress(lang.code)}
            />
          ))}
        </ScrollView>

        {/* Fixed footer with Confirm button */}
        <View style={styles.footer}>
          <AppButtonComponent
            title={t("confirm")}
            backgroundColor={AppColors.accentColor1}
            onPress={handleConfirm}
          />
        </View>
      </View>
    </ActionSheet>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    padding: s(16),
    height: vs(550), // ← explicit height (was maxHeight)
    flexDirection: 'column',
  },
  heading: {
    marginBottom: vs(20),
    textAlign: 'center',
  },
  list: {
    flex: 1, // now works — takes space between heading and footer
  },
  listContent: {
    paddingBottom: vs(12),
  },
  footer: {
    paddingTop: vs(12),
  },
})
