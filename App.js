import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ticket } from "lucide-react-native";
import { useFonts } from "expo-font";
import { colors, fontType } from "./assets/theme";
import ListEvent from "./src/components/ListEvent";

export default function App() {
  const [loaded] = useFonts(fontType);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.appName}>EvenFest.</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
          <Ticket color={colors.white()} size={24} />
        </TouchableOpacity>
      </View>

      <View style={styles.listCategory}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ ...category.item, marginLeft: 20 }}>
            <Text style={{ ...category.title, color: colors.blue() }}>
              All Events
            </Text>
          </View>
          <View style={category.item}>
            <Text style={category.title}>Cosplay</Text>
          </View>
          <View style={category.item}>
            <Text style={category.title}>Exhibition</Text>
          </View>
          <View style={category.item}>
            <Text style={category.title}>Doujinshi</Text>
          </View>
          <View style={{ ...category.item, marginRight: 20 }}>
            <Text style={category.title}>Music</Text>
          </View>
        </ScrollView>
      </View>

      <ListEvent />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: colors.white(),
  },
  greetingText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: colors.grey(),
  },
  appName: {
    fontFamily: "Poppins-Black",
    fontSize: 24,
    color: colors.black(),
  },
  iconButton: {
    backgroundColor: colors.blue(),
    padding: 10,
    borderRadius: 50,
  },
  listCategory: {
    paddingVertical: 15,
    backgroundColor: colors.white(),
  },
});

const category = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: colors.grey(0.1),
    marginHorizontal: 5,
  },
  title: {
    fontFamily: "Poppins-Bold",
    fontSize: 12,
    color: colors.grey(),
  },
});
