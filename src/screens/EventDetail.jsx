import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import {
  ArrowLeft,
  Heart,
  Bookmark,
  MapPin,
  Share2,
  MoreVertical,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { EventList } from "../data/events";
import { Image } from "expo-image";
import { colors } from "../../assets/theme";

const EventDetail = ({ route }) => {
  const { eventId } = route.params;

  const [iconStates, setIconStates] = useState({
    liked: { variant: "Linear", color: colors.grey(0.6) },
    bookmarked: { variant: "Linear", color: colors.grey(0.6) },
  });

  // Mencari data acara berdasarkan ID yang diklik
  const selectedEvent = EventList.find((event) => event.id === eventId);
  const navigation = useNavigation();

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

  if (!selectedEvent) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.grey(0.8)} size={24} />
        </TouchableOpacity>
        <View
          style={{ flexDirection: "row", justifyContent: "center", gap: 20 }}
        >
          <Share2 color={colors.grey(0.8)} size={24} />
          <MoreVertical color={colors.grey(0.8)} size={24} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 60,
          paddingBottom: 80,
        }}
      >
        <Image
          style={styles.image}
          source={{ uri: selectedEvent.image }}
          contentFit="cover"
          transition={500}
        />

        <View style={styles.metaContainer}>
          <Text style={styles.category}>{selectedEvent.category}</Text>
          <Text style={styles.date}>{selectedEvent.date}</Text>
        </View>

        <Text style={styles.title}>{selectedEvent.title}</Text>

        <View style={styles.locationWrapper}>
          <MapPin size={16} color={colors.grey(0.8)} />
          <Text style={styles.location}>{selectedEvent.location}</Text>
        </View>

        <Text style={styles.content}>{selectedEvent.description}</Text>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.interactionItem}>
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
        </View>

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
      </View>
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
    paddingTop: 8,
    paddingBottom: 4,
    position: "absolute",
    zIndex: 1000,
    top: 0,
    right: 0,
    left: 0,
    backgroundColor: colors.white(),
  },
  bottomBar: {
    position: "absolute",
    zIndex: 1000,
    backgroundColor: colors.white(),
    paddingVertical: 14,
    paddingHorizontal: 20,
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
  interactionItem: { flexDirection: "row", alignItems: "center" },
  joinButton: {
    backgroundColor: colors.blue(),
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  joinText: { color: colors.white(), fontFamily: "Poppins-Bold", fontSize: 14 },
});
