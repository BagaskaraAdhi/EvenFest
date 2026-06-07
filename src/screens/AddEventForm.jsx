import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { ArrowLeft, Image as ImageIcon } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";

const AddEventForm = () => {
  const dataCategory = [
    { id: 1, name: "Cosplay" },
    { id: 2, name: "Exhibition" },
    { id: 3, name: "Competition" },
    { id: 4, name: "Music" },
    { id: 5, name: "Meetup" },
    { id: 6, name: "Workshop" },
  ];

  const [eventData, setEventData] = useState({
    title: "",
    content: "",
    location: "",
    category: {},
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleChange = (key, value) =>
    setEventData({ ...eventData, [key]: value });

  // FUNGSI MEMILIH GAMBAR DARI GALERI
  const handleImagePick = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Izin Akses",
        "Aplikasi memerlukan izin untuk mengakses galeri foto.",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      const manipulatedResult = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1080 } }],
        { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG },
      );
      setImage(manipulatedResult.uri);
    }
  };

  // FUNGSI UPLOAD STORAGE & INSERT KE DATABASE SUPABASE
  const handleUpload = async () => {
    if (
      !eventData.title ||
      !eventData.location ||
      !eventData.content ||
      !eventData.category.name ||
      !image
    ) {
      Alert.alert(
        "Peringatan",
        "Harap isi semua data formulir dan pilih gambar poster!",
      );
      return;
    }

    setLoading(true);
    try {
      // 1. Upload ke Bucket 'eventfest'
      let filename = image.substring(image.lastIndexOf("/") + 1);
      const extension = filename.split(".").pop();
      filename = Date.now() + "." + extension;

      const fileImage = await fetch(image);
      const arrayBuffer = await fileImage.arrayBuffer();

      const { error: uploadError } = await supabase.storage
        .from("eventFest") // PASTIKAN NAMA BUCKET SUDAH DIBUAT
        .upload(filename, arrayBuffer, { contentType: "image/jpeg" });

      if (uploadError) throw uploadError;

      // 2. Dapatkan Public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("eventFest").getPublicUrl(filename);

      // 3. Simpan ke Tabel 'events'
      const { error: insertError } = await supabase.from("events").insert({
        title: eventData.title,
        location: eventData.location,
        content: eventData.content,
        category: eventData.category.name,
        image: publicUrl,
        created_at: new Date().toISOString(),
      });

      if (insertError) throw insertError;

      setLoading(false);
      navigation.navigate("MainApp", { screen: "Home" });
    } catch (e) {
      console.log(e);
      setLoading(false);
      Alert.alert(
        "Error",
        "Gagal mengunggah acara. Pastikan koneksi internet stabil.",
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.black()} size={24} />
        </Pressable>
        <View style={{ flex: 1, alignItems: "center", marginRight: 24 }}>
          <Text style={styles.title}>Tambah Event Baru</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingVertical: 20,
          gap: 12,
        }}
      >
        <View style={textInput.borderDashed}>
          <TextInput
            placeholder="Nama Event"
            value={eventData.title}
            onChangeText={(text) => handleChange("title", text)}
            placeholderTextColor={colors.grey(0.6)}
            style={textInput.title}
          />
        </View>
        <View style={textInput.borderDashed}>
          <TextInput
            placeholder="Lokasi Event"
            value={eventData.location}
            onChangeText={(text) => handleChange("location", text)}
            placeholderTextColor={colors.grey(0.6)}
            style={textInput.title}
          />
        </View>
        <View style={[textInput.borderDashed, { minHeight: 200 }]}>
          <TextInput
            placeholder="Deskripsi Acara..."
            value={eventData.content}
            onChangeText={(text) => handleChange("content", text)}
            placeholderTextColor={colors.grey(0.6)}
            multiline
            style={textInput.content}
          />
        </View>

        <View style={textInput.borderDashed}>
          <Text style={category.title}>Kategori Acara</Text>
          <View style={category.container}>
            {dataCategory.map((item, index) => {
              const bgColor =
                item.id === eventData.category.id
                  ? colors.black()
                  : colors.grey(0.08);
              const color =
                item.id === eventData.category.id
                  ? colors.white()
                  : colors.grey();
              return (
                <Pressable
                  key={index}
                  onPress={() =>
                    handleChange("category", { id: item.id, name: item.name })
                  }
                  style={({ pressed }) => [
                    category.item,
                    { backgroundColor: bgColor, opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <Text style={[category.name, { color: color }]}>
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* BAGIAN UNGGAH POSTER */}
        {image ? (
          <View style={{ position: "relative", marginTop: 10 }}>
            <Image
              style={{ width: "100%", height: 180, borderRadius: 8 }}
              source={{ uri: image }}
              contentFit="cover"
            />
            <Pressable style={styles.changeImageBtn} onPress={handleImagePick}>
              <Text
                style={{
                  color: colors.white(),
                  fontSize: 12,
                  fontFamily: "Poppins-Medium",
                }}
              >
                Ganti Poster
              </Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={handleImagePick}
            style={[
              textInput.borderDashed,
              {
                paddingVertical: 40,
                alignItems: "center",
                gap: 10,
                marginTop: 10,
              },
            ]}
          >
            <ImageIcon color={colors.grey(0.6)} size={40} />
            <Text
              style={{
                color: colors.grey(0.6),
                fontFamily: "Poppins-Medium",
                fontSize: 13,
              }}
            >
              Pilih Poster Dari Galeri
            </Text>
          </Pressable>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={handleUpload}
        >
          <Text style={styles.buttonLabel}>Publikasi Event</Text>
        </Pressable>
      </View>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.blue()} />
        </View>
      )}
    </View>
  );
};

export default AddEventForm;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  header: {
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    elevation: 2,
    backgroundColor: colors.white(),
  },
  title: { fontFamily: "Poppins-Bold", fontSize: 16, color: colors.black() },
  bottomBar: {
    backgroundColor: colors.white(),
    alignItems: "flex-end",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: colors.grey(0.1),
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: colors.blue(),
    borderRadius: 20,
  },
  buttonLabel: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.white(),
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  changeImageBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
});
const textInput = StyleSheet.create({
  borderDashed: {
    borderStyle: "dashed",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    borderColor: colors.grey(0.4),
  },
  title: {
    fontSize: 15,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
    padding: 0,
  },
  content: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    padding: 0,
  },
});
const category = StyleSheet.create({
  title: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: colors.grey(0.6),
  },
  container: { flexWrap: "wrap", flexDirection: "row", gap: 10, marginTop: 10 },
  item: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 25 },
  name: { fontSize: 11, fontFamily: "Poppins-Medium" },
});
