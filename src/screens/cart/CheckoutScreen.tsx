import { Alert, StyleSheet, View } from "react-native"
import AppSaveViewComponent from "../../components/views/AppSaveView"
import { commonStyles, sharedPaddingHorizontal } from "../../styles/sharedStyles"
import {vs, s} from 'react-native-size-matters'
import { AppColors } from "../../styles/colors"
import AppTextInputComponent from "../../components/inputs/AppTextInput"
import AppButtonComponent from "../../components/buttons/AppButton"
import { IS_Android, IS_IOS } from "../../constants/constants"
import AppTextInputControllerComponent from "../../components/inputs/AppTextInputController"
import { useForm } from "react-hook-form"
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup';

const CheckoutScreenComponent = () => {
  return <CheckoutScreen />
}
export default CheckoutScreenComponent

const schema = yup.object({
  fullName: yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  phoneNumber: yup.string().
    required("Phone number is required").
    matches(/^[0-9]+$/, "Must be only digits").
    min(10, "Phone number must be at least 10 digits long"),

  detailedAddress: yup.string()
    .required("Address is required")
    .min(15, "Please provide a detailed address with at least 15 characters.")
}).required()

type FormData = yup.InferType<typeof schema>

const CheckoutScreen = () => {
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema)
  })

  const saveOrder = (formData: FormData) => {
    Alert.alert(JSON.stringify(formData))
    console.log(formData)
  }

  return (
    <AppSaveViewComponent>
      <View style={styles.container}>
        <View style={styles.inputsContainer}>
          <AppTextInputControllerComponent
            control={control} placeholder="Full Name"
            name={"fullName"}
          />
          <AppTextInputControllerComponent
            control={control} placeholder="Phone Number"
            name={"phoneNumber"}
          />
          <AppTextInputControllerComponent
            control={control} placeholder="Detailed Address"
            name={"detailedAddress"}
          />
        </View>
      </View>
      <View style={styles.bottomButtonContainer}>
        <AppButtonComponent
          onPress={handleSubmit(saveOrder)}
          title="Confirm"
          backgroundColor={AppColors.accentColor1}

        />
      </View>
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: sharedPaddingHorizontal
  },
  inputsContainer: {
    ...commonStyles.shadow,
    padding: s(8),
    borderRadius: s(8),
    backgroundColor: AppColors.white,
    marginTop: IS_IOS ? vs(15) : undefined,
    paddingTop: vs(15)
  },
  bottomButtonContainer: {
    paddingHorizontal: sharedPaddingHorizontal,
    position: 'absolute',
    width: '100%',
    bottom: IS_Android ? vs(40) : vs(0),
    borderTopWidth: vs(1),
    borderColor: AppColors.lightGray
  }
})
