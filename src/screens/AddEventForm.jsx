import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import axios from "axios";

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

  const handleChange = (key, value) => {
    setEventData({
      ...eventData,
      [key]: value,
    });
  };

  const handleUpload = async () => {
    if (
      !eventData.title ||
      !eventData.location ||
      !eventData.content ||
      !eventData.category.name
    ) {
      alert("Harap isi semua data formulir terlebih dahulu!");
      return;
    }

    setLoading(true);
    try {
      await axios.post("https://6a02c3f00d92f63dd2540678.mockapi.io/events", {
        title: eventData.title,
        location: eventData.location,
        content: eventData.content,
        category: eventData.category,
        image: image,
        createdAt: new Date(),
      });
      setLoading(false);
      navigation.navigate("MainApp", { screen: "Home" });
    } catch (e) {
      console.log(e);
      setLoading(false);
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
            placeholder="Nama Event (Contoh: Comic Frontier 18)"
            value={eventData.title}
            onChangeText={(text) => handleChange("title", text)}
            placeholderTextColor={colors.grey(0.6)}
            style={textInput.title}
          />
        </View>

        <View style={textInput.borderDashed}>
          <TextInput
            placeholder="Lokasi (Contoh: UMM Dome, Malang)"
            value={eventData.location}
            onChangeText={(text) => handleChange("location", text)}
            placeholderTextColor={colors.grey(0.6)}
            style={textInput.title}
          />
        </View>

        <View style={[textInput.borderDashed, { minHeight: 200 }]}>
          <TextInput
            placeholder="Deskripsi acara, harga tiket, atau guest star..."
            value={eventData.content}
            onChangeText={(text) => handleChange("content", text)}
            placeholderTextColor={colors.grey(0.6)}
            multiline
            style={textInput.content}
          />
        </View>

        <View style={textInput.borderDashed}>
          <TextInput
            placeholder="Link URL Poster Acara"
            value={image}
            onChangeText={(text) => setImage(text)}
            placeholderTextColor={colors.grey(0.6)}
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
