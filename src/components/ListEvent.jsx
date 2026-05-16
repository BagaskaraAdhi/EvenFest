import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { CalendarDays, MapPin } from "lucide-react-native";
import { colors } from "../../assets/theme";

const eventData = [
  {
    id: "1",
    title: "Comic Frontier 18",
    category: "Exhibition & Doujin",
    date: "11 - 12 Mei 2026",
    location: "ICE BSD, Tangerang",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRduxoLAiw3Pn53MEQnaS_89VfxN-OK5Ww40w&s",
  },
  {
    id: "2",
    title: "Comic Frontier 22",
    category: "Exhibition, Conference, & Business",
    date: "7 Mei 2026",
    location: "Hotel Kempinski, Jakarta",
    image:
      "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1634025439/01kr5h3bntc2g7j5bh6dpzy8e3.jpg",
  },
  {
    id: "3",
    title: "Comic Frontier 22",
    category: "Cosplay Competition",
    date: "16 Mei 2026",
    location: "ICE BSD, Tangerang",
    image:
      "https://ruangcosplay.com/images/event/2026/5/116/lg/XQaXAHq3VX7YB62oLJC9.webp",
  },
];

export default function ListEvent() {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.cardContainer} activeOpacity={0.7}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.categoryText}>{item.category}</Text>
        <Text style={styles.titleText}>{item.title}</Text>
        <View style={styles.infoRow}>
          <CalendarDays color={colors.grey()} size={14} />
          <Text style={styles.infoText}>{item.date}</Text>
        </View>
        <View style={styles.infoRow}>
          <MapPin color={colors.grey()} size={14} />
          <Text style={styles.infoText}>{item.location}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={eventData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  cardContainer: {
    flexDirection: "row",
    backgroundColor: colors.white(),
    borderRadius: 12,
    marginBottom: 15,
    padding: 10,
    elevation: 2,
  },
  cardImage: {
    width: 90,
    height: 100,
    borderRadius: 8,
    resizeMode: "cover",
  },
  cardContent: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  categoryText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 11,
    color: colors.blue(),
    marginBottom: 4,
  },
  titleText: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    color: colors.black(),
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  infoText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: colors.grey(),
    marginLeft: 6,
  },
});
