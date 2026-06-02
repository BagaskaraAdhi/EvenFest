import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ticket } from "lucide-react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import ItemVertical from "../components/ItemVertical";
import axios from "axios";

export default function Home() {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();

  const fadeHeader = useRef(new Animated.Value(0)).current;
  const fadeCategory = useRef(new Animated.Value(0)).current;
  const fadeList = useRef(new Animated.Value(0)).current;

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

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDataEvent().then(() => setRefreshing(false));
  }, []);

  useFocusEffect(
    useCallback(() => {
      getDataEvent();
      Animated.stagger(250, [
        Animated.timing(fadeHeader, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(fadeCategory, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(fadeList, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start();
    }, []),
  );

  const slideIn = (animValue) => ({
    opacity: animValue,
    transform: [
      {
        translateY: animValue.interpolate({
          inputRange: [0, 1],
          outputRange: [50, 0],
        }),
      },
    ],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />
      <Animated.View style={[styles.header, slideIn(fadeHeader)]}>
        <View>
          <Text style={styles.title}>EvenFest.</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
          <Ticket color={colors.white()} size={24} />
        </TouchableOpacity>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Animated.View style={[{ flex: 1 }, slideIn(fadeList)]}>
          <View style={styles.listCard}>
            {loading ? (
              <ActivityIndicator
                size="large"
                color={colors.blue()}
                style={{ marginTop: 40 }}
              />
            ) : (
              eventData.map((item, index) => (
                <ItemVertical item={item} key={index} />
              ))
            )}
          </View>
        </Animated.View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    paddingHorizontal: 20,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    height: 65,
    paddingTop: 10,
    paddingBottom: 5,
    backgroundColor: colors.white(),
  },
  greetingText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: colors.grey(),
  },
  title: { fontSize: 26, fontFamily: "Poppins-Black", color: colors.black() },
  iconButton: { backgroundColor: colors.blue(), padding: 10, borderRadius: 50 },
  listCard: { paddingVertical: 15, gap: 2 },
});
