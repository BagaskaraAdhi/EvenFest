import {
  StyleSheet,
  Text,
  View,
  Animated,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Pressable,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  MapPin,
  Share2,
  MoreVertical,
  Edit,
  Trash2,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase"; // Import Supabase

const EventDetail = ({ route }) => {
  const { eventId } = route.params;
  const navigation = useNavigation();

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuVisible, setMenuVisible] = useState(false);

  const [iconStates, setIconStates] = useState({
    liked: { variant: "Linear", color: colors.grey(0.6) },
    bookmarked: { variant: "Linear", color: colors.grey(0.6) },
  });

  const scrollY = useRef(new Animated.Value(0)).current;
  const diffClampY = Animated.diffClamp(scrollY, 0, 52);
  const headerY = diffClampY.interpolate({
    inputRange: [0, 52],
    outputRange: [0, -52],
  });
  const bottomBarY = diffClampY.interpolate({
    inputRange: [0, 52],
    outputRange: [0, 52],
  });

  useEffect(() => {
    getEventById();
  }, [eventId]);

  const getEventById = async () => {
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("id", eventId)
        .single();
      if (error) throw error;
      setSelectedEvent(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    Alert.alert(
      "Hapus Event",
      "Apakah Anda yakin ingin menghapus jadwal event ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);
              const { error } = await supabase
                .from("events")
                .delete()
                .eq("id", eventId);
              if (error) throw error;
              setLoading(false);
              navigation.navigate("MainApp", { screen: "Home" });
            } catch (error) {
              console.error(error);
              setLoading(false);
              Alert.alert("Error", "Gagal menghapus data event");
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  const toggleIcon = (iconName) => {
    setIconStates((prevStates) => ({
      ...prevStates,
      [iconName]: {
        variant: prevStates[iconName].variant === "Linear" ? "Bold" : "Linear",
        color:
          prevStates[iconName].variant === "Linear"
            ? colors.blue()
            : colors.grey(0.6),
      },
    }));
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.white(),
        }}
      >
        <ActivityIndicator size="large" color={colors.blue()} />
      </View>
    );
  }

  if (!selectedEvent) return null;

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[styles.header, { transform: [{ translateY: headerY }] }]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey(0.8)} size={24} />
        </TouchableOpacity>
        <View
          style={{ flexDirection: "row", justifyContent: "center", gap: 20 }}
        >
          <Share2 color={colors.grey(0.8)} size={24} />
          <MoreVertical
            color={colors.grey(0.8)}
            size={24}
            onPress={() => setMenuVisible(true)}
          />
        </View>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 62,
          paddingBottom: 74,
        }}
      >
        <Image
          style={styles.image}
          source={{ uri: selectedEvent.image }}
          contentFit="cover"
          transition={500}
        />

        <View style={styles.metaContainer}>
          <Text style={styles.category}>
            {typeof selectedEvent.category === "object"
              ? selectedEvent.category?.name
              : selectedEvent.category}
          </Text>
          <Text style={styles.date}>Baru saja dimuat</Text>
        </View>

        <Text style={styles.title}>{selectedEvent.title}</Text>
        <View style={styles.locationWrapper}>
          <MapPin size={16} color={colors.grey(0.8)} />
          <Text style={styles.location}>{selectedEvent.location}</Text>
        </View>
        <Text style={styles.content}>{selectedEvent.content}</Text>
      </Animated.ScrollView>

      <Animated.View
        style={[styles.bottomBar, { transform: [{ translateY: bottomBarY }] }]}
      >
        <TouchableOpacity onPress={() => toggleIcon("liked")}>
          <Heart
            color={iconStates.liked.color}
            fill={
              iconStates.liked.variant === "Bold"
                ? iconStates.liked.color
                : "none"
            }
            size={26}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.joinButton}>
          <Text style={styles.joinText}>Daftar Hadir</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => toggleIcon("bookmarked")}>
          <Bookmark
            color={iconStates.bookmarked.color}
            fill={
              iconStates.bookmarked.variant === "Bold"
                ? iconStates.bookmarked.color
                : "none"
            }
            size={26}
          />
        </TouchableOpacity>
      </Animated.View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={menuVisible}
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate("EditEvent", { eventId: selectedEvent.id });
              }}
            >
              <Edit color={colors.black()} size={20} />
              <Text style={styles.menuText}>Edit</Text>
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                handleDelete();
              }}
            >
              <Trash2 color={colors.red()} size={20} />
              <Text style={[styles.menuText, { color: colors.red() }]}>
                Hapus
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

export default EventDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  header: {
    paddingHorizontal: 20,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    position: "absolute",
    zIndex: 1000,
    top: 0,
    right: 0,
    left: 0,
    backgroundColor: colors.white(),
    elevation: 2,
  },
  bottomBar: {
    position: "absolute",
    zIndex: 1000,
    backgroundColor: colors.white(),
    paddingVertical: 14,
    paddingHorizontal: 40,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: colors.grey(0.1),
  },
  image: { height: 220, width: "100%", borderRadius: 15 },
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  category: {
    color: colors.blue(),
    fontFamily: "Poppins-SemiBold",
    fontSize: 12,
  },
  date: { color: colors.grey(0.8), fontFamily: "Poppins-Medium", fontSize: 12 },
  title: {
    fontSize: 22,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
    marginTop: 5,
  },
  locationWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
    marginBottom: 15,
  },
  location: {
    color: colors.grey(0.8),
    fontFamily: "Poppins-Medium",
    fontSize: 13,
  },
  content: {
    color: colors.grey(),
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    lineHeight: 22,
  },
  joinButton: {
    backgroundColor: colors.blue(),
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 25,
  },
  joinText: { color: colors.white(), fontFamily: "Poppins-Bold", fontSize: 14 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
  modalContent: {
    backgroundColor: colors.white(),
    marginTop: 60,
    marginRight: 24,
    borderRadius: 10,
    padding: 8,
    width: 140,
    elevation: 5,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 12,
  },
  menuText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
  },
  menuDivider: {
    height: 1,
    backgroundColor: colors.grey(0.1),
    marginHorizontal: 8,
  },
});
