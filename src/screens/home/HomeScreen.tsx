import { StyleSheet, View, Text, FlatList } from "react-native";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import AppSaveViewComponent from "../../components/views/AppSaveView";
import {vs, s} from 'react-native-size-matters'
import { AppFonts } from "../../styles/fonts";
import ProductCardComponent from "../../components/cards/ProductCard";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../store/reducers/cartSlice";
import { useEffect, useState } from "react";
import { getProductsData } from "../../config/dataServices";

const HomeScreenComponent = () => {
  return (
    <HomeScreen/>
  )
}
export default HomeScreenComponent;

const HomeScreen = () => {
  const dispatch = useDispatch()
  const [products, setProducts] = useState([])

  const fetchData = async()=> {
    const data = await getProductsData()
    console.log(data)
    setProducts(data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <AppSaveViewComponent style={{ flex: 1 }}>
      <HomeHeaderComponent />
      <FlatList
        style={{ flex: 1 }}
        numColumns={2}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={styles.flatlistStyle}
        contentContainerStyle={styles.flatlistStyle2}
        renderItem={({ item }) => (
          <ProductCardComponent
            imageURL={item.imageURL}
            title={item.title}
            price={item.price}
            onAddToCartPress={() => {dispatch(addItemToCart(item))}}
          />
        )}
      />
    </AppSaveViewComponent>
  )
}

const styles = StyleSheet.create({
  heading: {
    fontSize: vs(14),
    fontFamily: AppFonts.MontserratSemiBold,
  },
  body: {
    fontSize: vs(10),
    fontFamily: AppFonts.MontserratRegular,
  },
  flatlistStyle: {
    justifyContent: 'space-between',
  },
  flatlistStyle2: {
    paddingHorizontal: s(10),
    paddingTop: vs(10),    // 10 margin at the top
    paddingBottom: vs(10), // 10 margin at the bottom
    rowGap: vs(10),        // 10 gap between the rows
  }
})
