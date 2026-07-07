import { View, Text, FlatList } from "react-native";
import { MEALS } from "../data/dummy-data";
import MealItem from "../components/MealItem";
import { CATEGORIES } from "../data/dummy-data";
import { useLayoutEffect } from "react";

function MealsOverViewScreen({ route, navigation }) {
  const catId = route.params.categoryId;

  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catId) >= 0;
  });

  // title set dynamically
  const mealsOverviewTitle = CATEGORIES.find((element) => element.id === catId).title;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: mealsOverviewTitle,
    });
  }, [catId, mealsOverviewTitle]);


  function displayMeals({ item }) {
    const mealItemProps = {
      id: item.id,
      title: item.title,
      imageUrl: item.imageUrl,
      duration: item.duration,
      complexity: item.complexity,
      affordability: item.affordability,
    };
    return <MealItem {...mealItemProps}/>;
  }

  return (
    <FlatList
      data={displayedMeals}
      renderItem={displayMeals}
      keyExtractor={(item) => item.id}
    />
  );
}

export default MealsOverViewScreen;
