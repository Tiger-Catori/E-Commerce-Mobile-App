import { StyleSheet, TouchableOpacity, View } from "react-native"
import {s, vs} from 'react-native-size-matters'
import { AppColors } from "../../styles/colors"
import AppTextComponent from "../texts/AppText"
import { FC } from "react"

const RadioWithTitleComponent : FC<RadioWithTitleProps> = ({selected, title, onPress}) => {
  return (
    <RadioWithTitle
      selected={selected}
      title={title}
      onPress={onPress}
    />
  )
}
export default RadioWithTitleComponent

interface RadioWithTitleProps {
  title: string;
  selected?: boolean;
  onPress?: () => void;
}

const RadioWithTitle : FC<RadioWithTitleProps> = ({selected, title, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.circle}>
        {
          selected === true && <View style={styles.innerCircle} />
        }
      </View>
      <AppTextComponent style={styles.title}>{title}</AppTextComponent>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: vs(5)
  },
  circle: {
    height: vs(20),
    width: s(20),
    borderRadius: s(10),
    borderWidth: s(2),
    borderColor: AppColors.black,
    // borderColor: AppColors.accentColor1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  innerCircle: {
    height: vs(10),
    width: s(10),
    borderRadius: s(5),
    backgroundColor: AppColors.black,
    // backgroundColor: AppColors.accentColor1
  },
  title: {
    fontSize: s(16),
    marginStart: s(10)
  }
})
