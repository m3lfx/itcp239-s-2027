import React, { useState, useEffect } from "react";
import { View, ScrollView, FlatList, StyleSheet, ActivityIndicator, Dimensions } from 'react-native'
import { Badge, HStack, Container, VStack, Input, Heading, Text, Icon, NativeBaseProvider, extendTheme } from "@gluestack-ui/themed-native-base";
import { Ionicons } from "@expo/vector-icons";
import ProductList from './ProductList'
import Banner from "../Shared/Banner";
import SearchedProduct from "./SearchedProduct";
import CategoryFilter from "./CategoryFilter";

const data = require('../../assets/data/products.json')
const productCategories = require('../../assets/data/categories.json')


var { height } = Dimensions.get('window')

const newColorTheme = {
    brand: {
        900: "#8287af",
        800: "#7c83db",
        700: "#b3bef6",
    },
};
const theme = extendTheme({ colors: newColorTheme });

const ProductContainer = () => {
    const [products, setProducts] = useState([])
    const [productsFiltered, setProductsFiltered] = useState([]);
    const [focus, setFocus] = useState();
    const [categories, setCategories] = useState([]);
    const [active, setActive] = useState([]);
    const [initialState, setInitialState] = useState([])
    const [productsCtg, setProductsCtg] = useState([])

    const searchProduct = (text) => {
        setProductsFiltered(
            products.filter((i) => i.name.toLowerCase().includes(text.toLowerCase()))
        )
    }
    const openList = () => {
        setFocus(true);
    }

    const onBlur = () => {
        setFocus(false);
    }

    const changeCtg = (ctg) => {
        {
            ctg === "all"
                ? [setProductsCtg(initialState), setActive(true)]
                : [
                    setProductsCtg(
                        products.filter((i) => i.category.$oid === ctg),
                        setActive(true)
                    ),
                ];
        }
    };

    useEffect(() => {
        setProducts(data);
        setProductsFiltered(data);
        setFocus(false);
        setCategories(productCategories)
        setActive(-1)
        setInitialState(data);

        return () => {
            setProducts([])
            setProductsFiltered([]);
            setFocus();
            setCategories([])
            setActive()
            setInitialState();
        }
    }, [])

    return (
        <NativeBaseProvider theme={theme}>

            <Container>

                <VStack w="100%" space={5} alignSelf="center">
                    <Heading fontSize="lg">Search</Heading>
                    <Input
                        onFocus={openList}
                        onChangeText={(text) => searchProduct(text)}
                        placeholder="Search"
                        variant="filled"
                        width="100%"
                        borderRadius="10"
                        py="1"
                        px="2"
                        InputLeftElement={<Icon ml="2" size="4" color="gray.400" as={<Ionicons name="search" />} />}
                        InputRightElement={focus == true ? <Icon ml="2" size="4" color="gray.400" as={<Ionicons name="close" onPress={onBlur} />} /> : null} />
                </VStack>

                {/* <View>
                   
                    <Text>Product Container</Text>

                    <View style={styles.listContainer} >
                        <FlatList
                            //    horizontal
                            columnWrapperStyle={{ justifyContent: 'space-between' }}
                            numColumns={2}
                            data={products}
                            // renderItem={({item}) => <Text>{item.brand}</Text>}
                            renderItem={({ item }) => <ProductList key={item.id} item={item} />}
                            keyExtractor={item => item.name}
                        />
                    </View>
                </View> */}

                {/* <VStack space={5} alignItems="center">
                    <Banner />
                    <FlatList
                        columnWrapperStyle={{ justifyContent: 'space-between' }}
                        numColumns={2}
                        data={products}
                        renderItem={({ item }) => <ProductList key={item._id.$oid} item={item} />}
                        keyExtractor={item => item._id.$oid}
                    />
                </VStack> */}

                {/* {focus === true ? (
                    <SearchedProduct
                        productsFiltered={productsFiltered}
                    />
                ) : (

                    <View style={styles.container}>
                        <VStack space={5} alignItems="center">
                            <Banner />
                            <FlatList
                                columnWrapperStyle={{ justifyContent: 'space-between' }}
                                numColumns={2}
                                data={products}
                                renderItem={({ item }) => <ProductList key={item._id.$oid} item={item} />}
                                keyExtractor={item => item._id.$oid}
                            />
                        </VStack>


                    </View>

                )} */}

                {focus === true ? (
                    <SearchedProduct
                        productsFiltered={productsFiltered}
                    />
                ) : (
                    <ScrollView>
                        <View>
                            <Banner />
                        </View>
                        <View >
                            <CategoryFilter
                                categories={categories}
                                categoryFilter={changeCtg}
                                productsCtg={productsCtg}
                                active={active}
                                setActive={setActive}
                            />
                        </View>
                        {productsCtg.length > 0 ? (
                            <View style={styles.listContainer}>
                                {productsCtg.map((item) => {
                                    return (
                                        <ProductList
                                            // navigation={props.navigation}
                                            key={item._id.$oid}
                                            item={item}
                                        />
                                    )
                                })}
                            </View>
                        ) : (
                            <View style={[styles.center, { height: height / 2 }]}>
                                <Text>No products found</Text>
                            </View>
                        )}

                    </ScrollView>
                )}
            </Container>
        </NativeBaseProvider>

    )
}

const styles = StyleSheet.create({
    container: {
        flexWrap: "wrap",
        backgroundColor: "gainsboro",
    },
    listContainer: {
        height: height,
        flex: 1,
        flexDirection: "row",
        alignItems: "flex-start",
        flexWrap: "wrap",
        backgroundColor: "gainsboro",
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default ProductContainer;