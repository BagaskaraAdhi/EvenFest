import React, { useEffect } from "react";
import { StyleSheet, Text, View, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../../assets/theme";

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    try {
      const userDataJSON = await AsyncStorage.getItem("userData");

      if (userDataJSON) {
        const userData = JSON.parse(userDataJSON);
        const { token, expires } = userData;

        if (token && expires) {
          const currentTime = new Date().getTime();
          if (currentTime <= expires) {
            setTimeout(() => {
              navigation.replace("MainApp");
            }, 1500);
          } else {
            setTimeout(() => {
              navigation.replace("Login");
            }, 1500);
          }
        } else {
          setTimeout(() => {
            navigation.replace("Login");
          }, 1500);
        }
      } else {
        setTimeout(() => {
          navigation.replace("Login");
        }, 1500);
      }
    } catch (error) {
      console.error("Error retrieving token data:", error);
      setTimeout(() => {
        navigation.replace("Login");
      }, 1500);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>EvenFest.</Text>
      <ActivityIndicator
        size="small"
        color={colors.blue()}
        style={{ marginTop: 20 }}
      />
      <View style={styles.footer}>
        <Text style={styles.footerText}>Presented By Bagaskara</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
    justifyContent: "center",
    alignItems: "center",
  },
  logo: { fontSize: 32, fontFamily: "Poppins-Black", color: colors.blue() },
  footer: { position: "absolute", bottom: 30 },
  footerText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: colors.grey(),
  },
});
