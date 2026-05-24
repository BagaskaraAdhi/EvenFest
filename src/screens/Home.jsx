import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ticket } from "lucide-react-native";
import { colors } from "../../assets/theme";
import ListEvent from "../components/ListEvent";
import { CategoryList } from "../data/categories";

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
        onPress={() => setSelected(item.id)}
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

export default function Home() {
  const fadeHeader = useRef(new Animated.Value(0)).current;
  const fadeCategory = useRef(new Animated.Value(0)).current;
  const fadeList = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(250, [
      Animated.timing(fadeHeader, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeCategory, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeList, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const slideIn = (animValue) => ({
    opacity: animValue,
    transform: [
      {
        translateY: animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [50, 0],
        }),
      },
    ],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />
      <Animated.View style={[styles.header, slideIn(fadeHeader)]}>
        <View>
          <Text style={styles.greetingText}>Konnichiwa, Wibu!</Text>
          <Text style={styles.title}>EvenFest.</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
          <Ticket color={colors.white()} size={24} />
        </TouchableOpacity>
      </Animated.View>
      <Animated.View style={[styles.listCategory, slideIn(fadeCategory)]}>
        <FlatListCategory />
      </Animated.View>
      <Animated.View style={[{ flex: 1 }, slideIn(fadeList)]}>
        <ListEvent styles={styles} />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    paddingHorizontal: 20,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 65,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: colors.white(),
  },
  greetingText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: colors.grey(),
  },
  title: { fontSize: 26, fontFamily: "Poppins-Black", color: colors.black() },
  iconButton: { backgroundColor: colors.blue(), padding: 10, borderRadius: 50 },
  listCategory: { paddingVertical: 15 },
  listBlog: { paddingVertical: 10 },
  listCard: { paddingVertical: 10, gap: 5 },
});

const categoryStyles = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: "center",
  },
  title: { fontFamily: "Poppins-Bold", fontSize: 12 },
});
