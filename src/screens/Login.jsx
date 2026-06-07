import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";

export default function Login() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email dan Password tidak boleh kosong.");
      return;
    }

    setLoading(true);
    try {
      // Memeriksa kredensial dengan Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        if (error.message === "Invalid login credentials") {
          Alert.alert("Error", "Email atau Password salah");
        } else {
          Alert.alert("Error", error.message);
        }
        setLoading(false);
        return;
      }

      // Menyimpan Token Akses ke AsyncStorage
      const currentTime = new Date().getTime();
      await AsyncStorage.setItem(
        "userData",
        JSON.stringify({
          token: data.session.access_token,
          expires: currentTime + data.session.expires_in * 1000,
        }),
      );

      setLoading(false);
      navigation.navigate("MainApp");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Terjadi kesalahan pada sistem.");
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>EvenFest.</Text>
        <Text style={styles.subtitle}>
          Selamat datang kembali, Silakan masuk.
        </Text>

        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Alamat Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white()} />
          ) : (
            <Text style={styles.buttonText}>Masuk</Text>
          )}
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.registerLink}>Daftar sekarang</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  content: { padding: 24, justifyContent: "center", flex: 1 },
  logo: {
    fontSize: 32,
    fontFamily: "Poppins-Black",
    color: colors.blue(),
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    color: colors.grey(),
    marginBottom: 40,
    textAlign: "center",
  },
  formContainer: { gap: 15, marginBottom: 30 },
  input: {
    backgroundColor: colors.grey(0.08),
    padding: 15,
    borderRadius: 10,
    fontFamily: "Poppins-Regular",
    fontSize: 13,
  },
  button: {
    backgroundColor: colors.blue(),
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: colors.white(),
    fontFamily: "Poppins-Bold",
    fontSize: 14,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  registerText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: colors.grey(),
  },
  registerLink: {
    fontFamily: "Poppins-Bold",
    fontSize: 13,
    color: colors.blue(),
  },
});
