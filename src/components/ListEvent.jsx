import { ScrollView, View } from "react-native";
import ListHorizontal from "./ListHorizontal";
import ItemVertical from "./ItemVertical";
import { EventList } from "../data/events";

export default function ListEvent({ styles }) {
  const horizontalData = EventList.slice(0, 2);
  const verticalData = EventList.slice(2);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.listBlog}>
        <ListHorizontal data={horizontalData} />
        <View style={styles.listCard}>
          {verticalData.map((item, index) => (
            <ItemVertical item={item} key={index} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
