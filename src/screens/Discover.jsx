import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";
import ItemVertical from "../components/ItemVertical";
import { colors } from "../../assets/theme";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import axios from "axios";

const searchHistoryData = [
  { id: 1, label: "Comifuro 18" },
  { id: 2, label: "Coswalk Malang" },
  { id: 3, label: "AFA Jakarta" },
  { id: 4, label: "J-Festival" },
  { id: 5, label: "Anisong Concert" },
];

const ItemRecent = ({ item }) => {
  return (
    <View style={recentStyles.button}>
      <Text style={recentStyles.label}>{item.label}</Text>
    </View>
  );
};

const Discover = () => {
  const navigation = useNavigation();
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fungsi untuk mengambil data Event dari MockAPI
  const getDataEvent = async () => {
    try {
      const response = await axios.get(
        "https://6a02c3f00d92f63dd2540678.mockapi.io/events",
      );
      setEventData(response.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // Fungsi untuk pull-to-refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDataEvent().then(() => setRefreshing(false));
  }, []);

  // Memanggil API setiap kali tab Discover dibuka
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getDataEvent();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.navigate("SearchPage")}
          style={styles.searchBar}
        >
          <Search size={18} color={colors.grey(0.5)} />
          <Text style={styles.placeholder}>
            Cari jadwal event atau cosplay...
          </Text>
        </Pressable>
      </View>

      <View style={recentStyles.container}>
        <Text style={recentStyles.textHeading}>Pencarian Terakhir</Text>
        <FlatList
          data={searchHistoryData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ItemRecent item={item} />}
          ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
          contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 5 }}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.sectionTitle}>Rekomendasi Acara</Text>
        <View style={styles.listCard}>
          {loading ? (
            <ActivityIndicator
              size="large"
              color={colors.blue()}
              style={{ marginTop: 40 }}
            />
          ) : (
            eventData.map((item, index) => (
              <ItemVertical item={item} key={index} />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  header: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    paddingBottom: 5,
  },
  searchBar: {
    flexDirection: "row",
    padding: 12,
    gap: 10,
    alignItems: "center",
    backgroundColor: colors.grey(0.08),
    borderRadius: 12,
    flex: 1,
  },
  placeholder: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    color: colors.grey(0.5),
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 5,
  },
  listCard: { paddingBottom: 20, gap: 2 },
});

const recentStyles = StyleSheet.create({
  container: { paddingVertical: 5 },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 25,
    borderColor: colors.grey(0.15),
    borderWidth: 1,
    backgroundColor: colors.white(),
  },
  label: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: colors.grey(0.75),
  },
  textHeading: {
    fontSize: 14,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
    paddingVertical: 6,
    paddingHorizontal: 20,
  },
});
