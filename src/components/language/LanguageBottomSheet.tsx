import { StyleSheet, View } from "react-native"
import ActionSheet from 'react-native-actions-sheet'
import AppTextComponent from "../texts/AppText"
import AppButtonComponent from "../buttons/AppButton"
import { AppColors } from "../../styles/colors"
import {s, vs} from 'react-native-size-matters'
import RadioWithTitleComponent from "../inputs/RadioWithTitle"

const LanguageBottomSheetComponent = () => {
  return <LanguageBottomSheet/>
}
export default LanguageBottomSheetComponent

const LanguageBottomSheet = () => {
  return (
    <ActionSheet id='LANG_SHEET'>
      <View style={styles.container}>
        <AppTextComponent style={styles.heading}>Change Language</AppTextComponent>
        <RadioWithTitleComponent title="English" selected={true} />
        <RadioWithTitleComponent title="Francais" selected={false} />
        <AppButtonComponent
          title="Confirm"
          backgroundColor={AppColors.accentColor1}
          onPress={() => {}}
        />
      </View>
    </ActionSheet>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: s(16)
  },
  heading: {
    marginBottom: vs(20),
    textAlign: 'center'
  }
})
