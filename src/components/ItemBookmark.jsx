import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { CalendarDays, MapPin, Trash2 } from "lucide-react-native";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";

const ItemBookmark = ({ item, onPress }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.cardItem}
      activeOpacity={0.9}
      onPress={() => navigation.navigate("EventDetail", { eventId: item.id })}
    >
      <View style={styles.imageWrapper}>
        <Image
          style={styles.cardImage}
          source={{ uri: item?.image }}
          contentFit="cover"
          transition={200}
        />
        <View style={[StyleSheet.absoluteFillObject, styles.cardOverlay]}>
          <View style={styles.badgeCategory}>
            <Text style={styles.badgeLabel}>{item?.category}</Text>
          </View>
          {/* Tombol hapus item dari bookmark menggunakan props 'onPress' bawaan */}
          <TouchableOpacity
            style={styles.iconRemove}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <Trash2 color={colors.white()} size={16} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.eventTitle} numberOfLines={1}>
          {item?.title}
        </Text>
        <Text style={styles.eventDescription} numberOfLines={2}>
          {item?.description}
        </Text>

        <View style={styles.cardInfo}>
          <View style={styles.infoRow}>
            <CalendarDays size={14} color={colors.grey(0.6)} />
            <Text style={styles.cardText}>{item?.date}</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={14} color={colors.grey(0.6)} />
            <Text style={styles.cardText} numberOfLines={1}>
              {item?.location}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ItemBookmark;

const styles = StyleSheet.create({
  cardItem: {
    backgroundColor: colors.white(),
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 15,
    elevation: 2,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    height: 140,
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  cardOverlay: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
  },
  badgeCategory: {
    backgroundColor: colors.white(),
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeLabel: {
    fontSize: 10,
    fontFamily: "Poppins-SemiBold",
    color: colors.blue(),
  },
  iconRemove: {
    backgroundColor: "rgba(235, 87, 87, 0.8)",
    padding: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  textContainer: {
    padding: 15,
    gap: 6,
  },
  eventTitle: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
  },
  eventDescription: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: "Poppins-Medium",
    color: colors.grey(0.8),
  },
  cardInfo: {
    flexDirection: "row",
    gap: 15,
    alignItems: "center",
    marginTop: 5,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  cardText: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: colors.grey(),
  },
});
