import {View, Text, FlatList} from "react-native";
import { MEALS } from "../data/dummy-data";
import MealItem from "../components/MealItem";

function MealsOverViewScreen({route}){
    const catId = route.params.categoryId;
    const displayedMeals = MEALS.filter((mealItem)=>{
        return mealItem.categoryIds.indexOf(catId) >= 0;
    })

    function displayMeals({item}){
        const mealItemProps = {
            title: item.title,
            imageUrl: item.imageUrl,
            duration: item.duration,
            complexity: item.complexity,
            affordability: item.affordability
        }
        return <MealItem {...mealItemProps}/>
    }

    return(
        <FlatList data={displayedMeals} renderItem={displayMeals} keyExtractor={(item) => item.id}/>
    )
}

export default MealsOverViewScreen;