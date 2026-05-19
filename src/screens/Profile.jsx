import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { Settings } from "lucide-react-native";
import { Image } from "expo-image";
import { EventList } from "../data/events";
import ItemVertical from "../components/ItemVertical";
import { colors } from "../../assets/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const profileData = {
  profilePict:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQFcutFwuxhZQojU4WkFP0knlX_OiK_ock1A&s",
  name: "Bagaskara Adhi P.",
  nim: "NIM. 2318090",
  memberSince: "Februari, 2023",
  attendedCount: 12,
  wishlistCount: 4,
  cosplanCount: 6,
};

const Profile = () => {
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

          {/* Menggunakan Susunan Flex Row untuk Kolom Statistik Acara Pengguna */}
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
            {EventList.slice(2, 4).map((item, index) => (
              <ItemVertical item={item} key={index} />
            ))}
          </View>
        </View>
      </ScrollView>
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
  eventList: { gap: 2 },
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
