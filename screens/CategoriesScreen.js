import { View, Text, FlatList, StyleSheet } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTiles from "../components/CategoryGridTiles";
import { useNavigation } from "@react-navigation/native";

function CategoriesScreen() {
  const navigation = useNavigation()
  function renderCategoryItem({ item }) {
    return (
      <CategoryGridTiles
        title={item.title}
        color={item.color}
        onPress={pressHandler}
      />
    );
  }

  function pressHandler() {
    navigation.navigate("mealsOverViewScreen", {catId: item.id});
  }

  return (
    <FlatList
      numColumns={2}
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryItem}
    />
  );
}

export default CategoriesScreen;

const styles = StyleSheet.create({});
