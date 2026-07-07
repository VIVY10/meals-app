import { View, Text, FlatList, StyleSheet } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTiles from "../components/CategoryGridTiles";
import { useNavigation } from "@react-navigation/native";

function CategoriesScreen() {
  const navigation = useNavigation();
  function renderCategoryItem({ item }) {
    function pressHandler() {
      navigation.navigate("MealsOverViewScreen", {
        categoryId: item.id,
      });
    }
    return (
      <CategoryGridTiles
        title={item.title}
        color={item.color}
        onPress={pressHandler}
      />
    );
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
