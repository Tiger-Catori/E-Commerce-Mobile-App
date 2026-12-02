// Font Families.
//
export const AppFonts = {
  // Lora
  LoraBold: "Lora-Bold",
  LoraSemiBold: "Lora-SemiBold",
  LoraMedium: "Lora-Medium",
  LoraRegular: "Lora-Regular",

  // Nunito
  NunitoBold: "Nunito-Bold",
  NunitoSemiBold: "Nunito-SemiBold",
  NunitoMedium: "Nunito-Medium",
  NunitoRegular: "Nunito-Regular",
  NunitoLight: "Nunito-Light",

  // Montserrat
  MontserratBold: "Montserrat-Bold",
  MontserratSemiBold: "Montserrat-SemiBold",
  MontserratMedium: "Montserrat-Medium",
  MontserratRegular: "Montserrat-Regular",
  MontserratLight: "Montserrat-Light",

  // Raleway
  RalewayBold: "Raleway-Bold",
  RalewaySemiBold: "Raleway-SemiBold",
  RalewayMedium: "Raleway-Medium",
  RalewayRegular: "Raleway-Regular",
  RalewayLight: "Raleway-Light",
};

export const Lora = {
  "Lora-Bold": require("../assets/fonts/Lora/Lora-Bold.ttf"),
  "Lora-SemiBold": require("../assets/fonts/Lora/Lora-SemiBold.ttf"),
  "Lora-Medium": require("../assets/fonts/Lora/Lora-Medium.ttf"),
  "Lora-Regular": require("../assets/fonts/Lora/Lora-Regular.ttf"),
};

export const Nunito = {
  "Nunito-Bold": require("../assets/fonts/Nunito/Nunito-Bold.ttf"),
  "Nunito-SemiBold": require("../assets/fonts/Nunito/Nunito-SemiBold.ttf"),
  "Nunito-Medium": require("../assets/fonts/Nunito/Nunito-Medium.ttf"),
  "Nunito-Regular": require("../assets/fonts/Nunito/Nunito-Regular.ttf"),
  "Nunito-Light": require("../assets/fonts/Nunito/Nunito-Light.ttf"),
};

export const Montserrat = {
  "Montserrat-Bold": require("../assets/fonts/Montserrat/Montserrat-Bold.ttf"), // Fixed the missing ./
  "Montserrat-SemiBold": require("../assets/fonts/Montserrat/Montserrat-SemiBold.ttf"),
  "Montserrat-Medium": require("../assets/fonts/Montserrat/Montserrat-Medium.ttf"),
  "Montserrat-Regular": require("../assets/fonts/Montserrat/Montserrat-Regular.ttf"),
  "Montserrat-Light": require("../assets/fonts/Montserrat/Montserrat-Light.ttf"),
};

export const Raleway = {
  "Raleway-Bold": require("../assets/fonts/Raleway/Raleway-Bold.ttf"),
  "Raleway-SemiBold": require("../assets/fonts/Raleway/Raleway-SemiBold.ttf"),
  "Raleway-Medium": require("../assets/fonts/Raleway/Raleway-Medium.ttf"),
  "Raleway-Regular": require("../assets/fonts/Raleway/Raleway-Regular.ttf"),
  "Raleway-Light": require("../assets/fonts/Raleway/Raleway-Light.ttf"),
};

// Exportiing a combined object so useFonts can read it all at once
export const customFonts = {
  ...Lora,
  ...Nunito,
  ...Montserrat,
  ...Raleway,
};
