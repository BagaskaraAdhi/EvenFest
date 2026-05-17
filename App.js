import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ticket } from "lucide-react-native";
import { useFonts } from "expo-font";
import { colors, fontType } from "./assets/theme";
import ListEvent from "./src/components/ListEvent";
import { CategoryList } from "./src/data/categories";

const ItemCategory = ({ item, onPress, color, textColor }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={[categoryStyles.item, { backgroundColor: color }]}>
        <Text style={[categoryStyles.title, { color: textColor }]}>
          {item.categoryName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const FlatListCategory = () => {
  const [selected, setSelected] = useState(1);

  const renderItem = ({ item }) => {
    const color = item.id === selected ? colors.blue() : colors.grey(0.1);
    const textColor = item.id === selected ? colors.white() : colors.grey();

    return (
      <ItemCategory
        item={item}
        onPress={() => setSelected(item.id)} // Mengubah nilai State ketika kategori ditekan
        color={color}
        textColor={textColor}
      />
    );
  };

  return (
    <FlatList
      data={CategoryList}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      contentContainerStyle={{ paddingHorizontal: 20 }}
      horizontal
      showsHorizontalScrollIndicator={false}
    />
  );
};

export default function App() {
  const [loaded] = useFonts(fontType);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>EvenFest.</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
          <Ticket color={colors.white()} size={24} />
        </TouchableOpacity>
      </View>

      <View style={styles.listCategory}>
        <FlatListCategory />
      </View>

      <ListEvent styles={styles} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    paddingHorizontal: 20,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: colors.white(),
  },
  greetingText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: colors.grey(),
  },
  title: {
    fontSize: 24,
    fontFamily: "Poppins-Black",
    color: colors.black(),
  },
  iconButton: {
    backgroundColor: colors.blue(),
    padding: 10,
    borderRadius: 50,
  },
  listCategory: {
    paddingVertical: 10,
  },
  listBlog: {
    paddingVertical: 10,
  },
  listCard: {
    paddingVertical: 10,
    gap: 5,
  },
});

const categoryStyles = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
  },
  title: {
    fontFamily: "Poppins-Bold",
    fontSize: 12,
  },
});
