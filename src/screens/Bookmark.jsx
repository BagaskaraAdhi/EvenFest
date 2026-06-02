import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Plus } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ItemBookmark from "../components/ItemBookmark";
import { colors } from "../../assets/theme";
import { useFocusEffect } from "@react-navigation/native";
import axios from "axios";

const Bookmark = () => {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [slideAnims, setSlideAnims] = useState([]);

  // Fungsi untuk mengambil data dan mereset animasi
  const getDataEvent = async () => {
    try {
      const response = await axios.get(
        "https://6a02c3f00d92f63dd2540678.mockapi.io/events",
      );

      // Sebagai simulasi bookmark, kita ambil 3 data saja
      const bookmarkedData = response.data.slice(0, 3);
      setEventData(bookmarkedData);

      // Membuat array animasi baru (mulai dari posisi 400 pixel di luar layar)
      const anims = bookmarkedData.map(() => new Animated.Value(400));
      setSlideAnims(anims);

      setLoading(false);

      // Jalankan animasi meluncur bergantian (stagger)
      Animated.stagger(
        300,
        anims.map((anim) =>
          Animated.spring(anim, {
            toValue: 0,
            friction: 5,
            tension: 50,
            useNativeDriver: true,
          }),
        ),
      ).start();
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDataEvent().then(() => setRefreshing(false));
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getDataEvent();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Event Tersimpan</Text>
        <TouchableOpacity style={styles.iconAdd} activeOpacity={0.7}>
          <Plus color={colors.black()} size={26} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.listWrapper}>
          {loading ? (
            <ActivityIndicator
              size="large"
              color={colors.blue()}
              style={{ marginTop: 40 }}
            />
          ) : (
            eventData.map((item, index) => {
              // Mencegah error jika nilai animasi sedang diproses
              const animValue = slideAnims[index] || new Animated.Value(400);

              return (
                <Animated.View
                  key={index}
                  style={{
                    transform: [{ translateX: animValue }],
                  }}
                >
                  <ItemBookmark
                    item={item}
                    onPress={() => console.log("Hapus item ID: " + item.id)}
                  />
                </Animated.View>
              );
            })
          )}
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
