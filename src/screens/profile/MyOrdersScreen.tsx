import { FlatList, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import OrderItem from "../../components/cart/OrderItem";
import AppSafeView from "../../components/views/AppSaveView";
import HomeHeaderComponent from "../../components/headers/HomeHeader";
import { fetchUserOrders } from "../../config/dataServices";
import { getDateFromFireStoreTimeStampObject } from "../../helpers/dateTimeHelper";

const MyOrdersScreenComponent = () => {
  return <MyOrdersScreen />
}

export default MyOrdersScreenComponent;

const MyOrdersScreen = () => {
  // Dummy data for rendering the component
  const orderData = [
    {
      id: 1,
      date: "2025-01-01",
      totalAmount: 120.5,
      totalPrice: "$150",
    },
    {
      id: 2,
      date: "2025-01-02",
      totalAmount: 75.0,
      totalPrice: "$90",
    },
    {
      id: 3,
      date: "2025-01-03",
      totalAmount: 200.25,
      totalPrice: "$250",
    },
  ];

  const [ordersList, setOrdersList] = useState([])
  const getOrders = async() => {
    const response = await fetchUserOrders()
    setOrdersList(response)
  }

  useEffect(() => {
    getOrders()
  }, [])

  return (
    <AppSafeView>
      {/*<HomeHeaderComponent />*/}
      <FlatList
        contentContainerStyle={{ paddingHorizontal: sharedPaddingHorizontal }}
        data={ordersList}
        keyExtractor={(item, index) => item?.id.toString()}
        renderItem={({ item }) => {
          console.log("item")
          return (
          <OrderItem
            date={getDateFromFireStoreTimeStampObject(item.createdAt)}
            totalAmount={item.totalProductsPricesSum}
            totalPrice={item.totalPrice}
            style={{ marginBottom: 10 }}
          />
        )}}
      />
    </AppSafeView>
  );
};

const styles = StyleSheet.create({

});
