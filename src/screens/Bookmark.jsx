import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Plus } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EventList } from "../data/events";
import ItemBookmark from "../components/ItemBookmark";
import { colors } from "../../assets/theme";

const Bookmark = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Event Tersimpan</Text>
        <TouchableOpacity style={styles.iconAdd} activeOpacity={0.7}>
          <Plus color={colors.black()} size={24} />
        </TouchableOpacity>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listWrapper}>
          {EventList.slice(0, 3).map((item, index) => (
            <ItemBookmark
              item={item}
              key={index}
              onPress={() => console.log("Hapus item ID: " + item.id)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Bookmark;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    paddingHorizontal: 20,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    backgroundColor: colors.white(),
    elevation: 1,
  },
  title: {
    fontSize: 20,
    fontFamily: "Poppins-ExtraBold",
    color: colors.black(),
  },
  iconAdd: { padding: 4 },
  listWrapper: { paddingHorizontal: 20, paddingVertical: 15 },
});
