import React, { useState, useCallback } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Settings, Edit } from "lucide-react-native";
import { Image } from "expo-image";
import axios from "axios";
import ItemVertical from "../components/ItemVertical";
import { colors } from "../../assets/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

const profileData = {
  profilePict:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop",
  name: "Bagaskara Adhi P.",
  nim: "NIM. 2318090",
  memberSince: "Februari, 2026",
  attendedCount: 12,
  wishlistCount: 4,
  cosplanCount: 6,
};

const Profile = () => {
  const navigation = useNavigation();
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getDataEvent();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Settings color={colors.black()} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profileHeader}>
          <Image
            style={profileStyles.pic}
            source={{ uri: profileData.profilePict }}
            contentFit="cover"
            transition={200}
          />
          <View style={{ gap: 2, alignItems: "center" }}>
            <Text style={profileStyles.name}>{profileData.name}</Text>
            <Text style={profileStyles.info}>{profileData.nim}</Text>
            <Text style={profileStyles.subInfo}>
              Anggota sejak {profileData.memberSince}
            </Text>
          </View>

          <View style={profileStyles.statsContainer}>
            <View style={profileStyles.statItem}>
              <Text style={profileStyles.sum}>{profileData.attendedCount}</Text>
              <Text style={profileStyles.tag}>Hadir</Text>
            </View>
            <View style={profileStyles.statItem}>
              <Text style={profileStyles.sum}>{profileData.wishlistCount}</Text>
              <Text style={profileStyles.tag}>Wishlist</Text>
            </View>
            <View style={profileStyles.statItem}>
              <Text style={profileStyles.sum}>{profileData.cosplanCount}</Text>
              <Text style={profileStyles.tag}>Cosplan</Text>
            </View>
          </View>
          <TouchableOpacity
            style={profileStyles.buttonEdit}
            activeOpacity={0.8}
          >
            <Text style={profileStyles.buttonText}>Edit Profil</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Riwayat Kunjungan Acara</Text>
          <View style={styles.eventList}>
            {/* Tampilkan Loading Indicator jika data masih diambil, jika selesai maka map data dari API */}
            {loading ? (
              <ActivityIndicator
                size="large"
                color={colors.blue()}
                style={{ marginTop: 20 }}
              />
            ) : (
              // Menggunakan .slice(0, 3) agar riwayat yang tampil dibatasi maksimal 3 terbaru supaya profil tidak terlalu panjang
              eventData
                .slice(0, 3)
                .map((item, index) => <ItemVertical item={item} key={index} />)
            )}
          </View>
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          styles.floatingButton,
          {
            opacity: pressed ? 0.8 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
        onPress={() => navigation.navigate("AddEvent")}
      >
        <Edit color={colors.white()} size={20} />
      </Pressable>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  header: {
    paddingHorizontal: 20,
    justifyContent: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    height: 50,
  },
  scrollContent: { paddingVertical: 10 },
  profileHeader: { gap: 15, alignItems: "center", marginBottom: 20 },
  historySection: { marginTop: 10 },
  sectionTitle: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
    paddingHorizontal: 20,
    marginBottom: 5,
  },
  eventList: { gap: 2, paddingBottom: 20 },
  floatingButton: {
    backgroundColor: colors.blue(),
    padding: 15,
    position: "absolute",
    bottom: 24,
    right: 24,
    borderRadius: 15,
    elevation: 8,
  },
});

const profileStyles = StyleSheet.create({
  pic: { width: 100, height: 100, borderRadius: 50 },
  name: { color: colors.black(), fontSize: 18, fontFamily: "Poppins-Bold" },
  info: { fontSize: 13, fontFamily: "Poppins-SemiBold", color: colors.blue() },
  subInfo: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: colors.grey(),
  },
  statsContainer: {
    flexDirection: "row",
    gap: 40,
    marginTop: 10,
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 15,
  },
  statItem: { alignItems: "center" },
  sum: { fontSize: 16, fontFamily: "Poppins-Bold", color: colors.black() },
  tag: { fontSize: 12, fontFamily: "Poppins-Regular", color: colors.grey(0.8) },
  buttonEdit: {
    paddingHorizontal: 32,
    paddingVertical: 10,
    backgroundColor: colors.grey(0.1),
    borderRadius: 20,
    marginTop: 5,
  },
  buttonText: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
  },
});
