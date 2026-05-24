import React, { useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
} from "react-native";
import { Plus } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EventList } from "../data/events";
import ItemBookmark from "../components/ItemBookmark";
import { colors } from "../../assets/theme";

const Bookmark = () => {
  const savedEvents = EventList.slice(0, 3);

  const slideAnims = useRef(
    savedEvents.map(() => new Animated.Value(400)),
  ).current;
  useEffect(() => {
    Animated.stagger(
      300,
      slideAnims.map((anim) =>
        Animated.spring(anim, {
          toValue: 0,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        }),
      ),
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Event Tersimpan</Text>
        <TouchableOpacity style={styles.iconAdd} activeOpacity={0.7}>
          <Plus color={colors.black()} size={26} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listWrapper}>
          {savedEvents.map((item, index) => (
            <Animated.View
              key={index}
              style={{
                transform: [{ translateX: slideAnims[index] }],
              }}
            >
              <ItemBookmark
                item={item}
                onPress={() => console.log("Hapus item ID: " + item.id)}
              />
            </Animated.View>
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
