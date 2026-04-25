import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppProvider } from './context/AppContext';

import Navigation from './layout/Navigation';
import Footer from './layout/Footer';

import Hero from './components/Hero';
import SignIn from './components/SignIn';
import Register from './components/Register';
import SignOut from './components/SignOut';
import SearchResults from './components/SearchResults';
import UserAccount from './components/UserAccount';
import Dashboard from './components/Dashboard';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import PlaceOrder from './components/PlaceOrder';
import AddShop from './components/AddShop';
import AddProduct from './components/AddProduct';
import ManageProduct from './components/ManageProduct';
import ShopDetail from './components/ShopDetail';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <SafeAreaView style={styles.container}>
        <NavigationContainer>
          <Navigation />
          <View style={styles.content}>
            <Stack.Navigator initialRouteName="Hero" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Hero" component={Hero} />
              <Stack.Screen name="Login" component={SignIn} />
              <Stack.Screen name="Register" component={Register} />
              <Stack.Screen name="SignOut" component={SignOut} />
              <Stack.Screen name="Search" component={SearchResults} />
              <Stack.Screen name="Profile" component={UserAccount} />
              <Stack.Screen name="Dashboard" component={Dashboard} />
              <Stack.Screen name="ProductDetail" component={ProductDetail} />
              <Stack.Screen name="ShopDetail" component={ShopDetail} />
              <Stack.Screen name="Cart" component={Cart} />
              <Stack.Screen name="Checkout" component={PlaceOrder} />
              <Stack.Screen name="AddShop" component={AddShop} />
              <Stack.Screen name="AddProduct" component={AddProduct} />
              <Stack.Screen name="ManageProduct" component={ManageProduct} />
            </Stack.Navigator>
          </View>
        </NavigationContainer>
      </SafeAreaView>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1 }
});
