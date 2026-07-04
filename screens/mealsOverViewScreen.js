import {View, Text} from "react-native";
import { MEALS } from "../data/dummy-data";

function MealsOverViewScreen({route}){
    const catId = route.params.categoryId;
    const displayedMeals = MEALS.filter((mealItem)=>{
        return mealItem.categoryIds.indexOf(catId) >= 0;
    })

    return(
        <View>
            <Text> Meals Over  { catId } </Text>
        </View>
    )
}

export default MealsOverViewScreen;