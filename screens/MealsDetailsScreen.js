import { View, Text } from "react-native";
import { use, useLayoutEffect } from "react";

function MealsDetailsScreen({ route, navigation }) {
  const { id, title } = route.params;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: title,
    });
  }, [id, title]);

  return (
    <View>
      <Text>Hello Detailed Meal</Text>
    </View>
  );
}

export default MealsDetailsScreen;
