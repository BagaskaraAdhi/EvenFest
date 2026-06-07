import React, { useState, useCallback } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Settings, Edit } from "lucide-react-native";
import { Image } from "expo-image";
import ItemVertical from "../components/ItemVertical";
import { colors } from "../../assets/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useActionSheet } from "@expo/react-native-action-sheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../libs/supabase";
import { formatDate } from "../utils/formatDate";

export default function Profile() {
  const navigation = useNavigation();
  const { showActionSheetWithOptions } = useActionSheet(); // Modul Logout [cite: 74]
  const [profileData, setProfileData] = useState(null);
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fungsi Logout [cite: 74]
  const handleLogout = async () => {
    await supabase.auth.signOut();
    await AsyncStorage.removeItem("userData");
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  const openActionSheet = () => {
    const options = ["Log out", "Batal"];
    const destructiveButtonIndex = 0;
    const cancelButtonIndex = 1;

    showActionSheetWithOptions(
      { options, cancelButtonIndex, destructiveButtonIndex },
      (selectedIndex) => {
        if (selectedIndex === 0) {
          handleLogout();
        }
      },
    );
  };

  // Mengambil Profil Pengguna [cite: 74]
  const getDataProfile = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single();
        if (error) throw error;
        setProfileData(data);
      }
    } catch (error) {
      console.error("Error fetching profile:", error.message);
    }
  };

  // Mengambil Riwayat Event (Diganti dari blogs ke events) [cite: 78]
  const getDataEvent = async () => {
    try {
      const { data, error } = await supabase.from("events").select("*");
      if (error) throw error;
      setEventData(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      getDataProfile();
      getDataEvent();
      setRefreshing(false);
    }, 1500);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getDataProfile();
      getDataEvent();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7} onPress={openActionSheet}>
          <Settings color={colors.black()} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {profileData && (
          <View style={styles.profileHeader}>
            <Image
              style={profileStyles.pic}
              source={{ uri: profileData.photo_url }}
              contentFit="cover"
              transition={200}
            />
            <View style={{ gap: 2, alignItems: "center" }}>
              <Text style={profileStyles.name}>{profileData.full_name}</Text>
              <Text style={profileStyles.subInfo}>
                Anggota sejak {formatDate(profileData.created_at)}
              </Text>
            </View>

            <View style={profileStyles.statsContainer}>
              <View style={profileStyles.statItem}>
                <Text style={profileStyles.sum}>{profileData.total_post}</Text>
                <Text style={profileStyles.tag}>Postingan</Text>
              </View>
              <View style={profileStyles.statItem}>
                <Text style={profileStyles.sum}>
                  {profileData.following_count}
                </Text>
                <Text style={profileStyles.tag}>Mengikuti</Text>
              </View>
              <View style={profileStyles.statItem}>
                <Text style={profileStyles.sum}>
                  {profileData.followers_count}
                </Text>
                <Text style={profileStyles.tag}>Pengikut</Text>
              </View>
            </View>

            <TouchableOpacity
              style={profileStyles.buttonEdit}
              activeOpacity={0.8}
            >
              <Text style={profileStyles.buttonText}>Edit Profil</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Semua Acara</Text>
          <View style={styles.eventList}>
            {loading ? (
              <ActivityIndicator
                size="large"
                color={colors.blue()}
                style={{ marginTop: 20 }}
              />
            ) : eventData.length > 0 ? (
              eventData.map((item, index) => (
                <ItemVertical item={item} key={index} />
              ))
            ) : (
              <Text
                style={{
                  textAlign: "center",
                  marginTop: 20,
                  fontFamily: "Poppins-Medium",
                  color: colors.grey(),
                }}
              >
                Belum ada acara.
              </Text>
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
}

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
