import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { CalendarDays, MapPin } from "lucide-react-native";
import { colors } from "../../assets/theme";

const ItemVertical = ({ item }) => {
  return (
    <TouchableOpacity style={styles.cardItem} activeOpacity={0.7}>
      {/* Mengatur ukuran gambar secara tetap menggunakan layout kotak */}
      <Image
        style={styles.cardImage}
        source={{ uri: item.image }}
        contentFit="cover"
        transition={200}
      />
      {/* cardContent menggunakan tata letak flex vertikal untuk menyusun informasi teks */}
      <View style={styles.cardContent}>
        <View style={styles.textWrapper}>
          <Text style={styles.cardCategory}>{item.category}</Text>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
        </View>

        {/* Menggunakan flexDirection row untuk menyusun ikon dan teks informasi secara horizontal */}
        <View style={styles.cardInfo}>
          <View style={styles.infoRow}>
            <CalendarDays size={12} color={colors.grey(0.7)} />
            <Text style={styles.cardText}>{item.date}</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={12} color={colors.grey(0.7)} />
            <Text style={styles.cardText} numberOfLines={1}>
              {item.location}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ItemVertical;

const styles = StyleSheet.create({
  cardItem: {
    backgroundColor: colors.white(),
    flexDirection: "row", // Menyusun gambar dan detail teks berdampingan secara horizontal
    borderRadius: 12,
    marginHorizontal: 20,
    marginVertical: 6,
    padding: 10,
    elevation: 2,
  },
  cardImage: {
    width: 85,
    height: 85,
    borderRadius: 8,
  },
  cardContent: {
    flex: 1, // Membuka ruang flexbox agar memenuhi sisa container
    marginLeft: 15,
    justifyContent: "space-between", // Memberikan jarak vertikal yang merata antara judul dan informasi bawah
    paddingVertical: 2,
  },
  textWrapper: {
    gap: 2,
  },
  cardCategory: {
    color: colors.blue(),
    fontSize: 10,
    fontFamily: "Poppins-SemiBold",
  },
  cardTitle: {
    fontSize: 14,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
  },
  cardInfo: {
    flexDirection: "column", // Menyusun baris tanggal dan lokasi secara vertikal di dalam sub-container
    gap: 2,
  },
  infoRow: {
    flexDirection: "row", // Menjaga posisi ikon dan teks agar sejajar horizontal
    alignItems: "center",
    gap: 5,
  },
  cardText: {
    fontSize: 11,
    fontFamily: "Poppins-Medium",
    color: colors.grey(0.8),
  },
});
