import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";

const EditEventForm = ({ route }) => {
  const { eventId } = route.params;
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
    image: "",
    category: {},
  });
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const handleChange = (key, value) => {
    setEventData({ ...eventData, [key]: value });
  };

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `https://6a02c3f00d92f63dd2540678.mockapi.io/events/${eventId}`,
        );
        const data = response.data;
        if (data) {
          setEventData({
            title: data.title,
            content: data.content,
            location: data.location,
            image: data.image,
            category: data.category || {},
          });
        }
      } catch (error) {
        console.error("Error fetching event data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await axios.put(
        `https://69767c4cc0c36a2a995134ea.mockapi.io/events/${eventId}`,
        {
          title: eventData.title,
          content: eventData.content,
          location: eventData.location,
          image: eventData.image,
          category: eventData.category,
        },
      );
      setLoading(false);
      navigation.navigate("EventDetail", { eventId });
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.black()} size={24} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: "center", marginRight: 24 }}>
          <Text style={styles.title}>Edit Jadwal Event</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingVertical: 10,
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
            placeholder="Lokasi"
            value={eventData.location}
            onChangeText={(text) => handleChange("location", text)}
            placeholderTextColor={colors.grey(0.6)}
            style={textInput.title}
          />
        </View>

        <View style={[textInput.borderDashed, { minHeight: 200 }]}>
          <TextInput
            placeholder="Deskripsi Acara"
            value={eventData.content}
            onChangeText={(text) => handleChange("content", text)}
            placeholderTextColor={colors.grey(0.6)}
            multiline
            style={textInput.content}
          />
        </View>

        <View style={textInput.borderDashed}>
          <TextInput
            placeholder="Link URL Gambar Poster"
            value={eventData.image}
            onChangeText={(text) => handleChange("image", text)}
            placeholderTextColor={colors.grey(0.6)}
            style={textInput.content}
          />
        </View>

        <View style={[textInput.borderDashed]}>
          <Text
            style={{
              fontSize: 12,
              fontFamily: "Poppins-Regular",
              color: colors.grey(0.6),
            }}
          >
            Kategori
          </Text>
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
                  style={[category.item, { backgroundColor: bgColor }]}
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
        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonLabel}>Simpan Perubahan</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.blue()} />
        </View>
      )}
    </SafeAreaView>
  );
};

export default EditEventForm;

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
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: colors.grey(0.1),
  },
  button: {
    width: "100%",
    paddingVertical: 12,
    backgroundColor: colors.blue(),
    borderRadius: 25,
    alignItems: "center",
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
  container: { flexWrap: "wrap", flexDirection: "row", gap: 10, marginTop: 10 },
  item: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 25 },
  name: { fontSize: 11, fontFamily: "Poppins-Medium" },
});
