import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import { supabase } from "../libs/supabase";

export default function Register() {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    let errorMessage = "";

    // Validasi Password
    if (password !== confirmPassword) {
      errorMessage = "Password dan konfirmasi password tidak cocok.";
    } else if (password.length < 8) {
      errorMessage = "Panjang kata sandi harus minimal 8 karakter.";
    } else {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).+$/;
      if (!passwordRegex.test(password)) {
        errorMessage = "Password harus mengandung kombinasi huruf dan angka.";
      }
    }

    if (errorMessage) {
      Alert.alert("Error", errorMessage);
      return;
    }

    setLoading(true);
    try {
      // Mendaftarkan user ke sistem Auth Supabase
      const { data: authData, error: signUpError } = await supabase.auth.signUp(
        {
          email,
          password,
        },
      );

      if (signUpError) throw signUpError;

      // Menyimpan data tambahan ke tabel 'users'
      const { error: insertError } = await supabase.from("users").upsert({
        id: authData.user.id,
        full_name: fullName,
        email: email,
        photo_url: `https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=2680&q=80`,
        followers_count: 0,
        following_count: 0,
        total_post: 0,
        created_at: new Date().toISOString(),
      });

      if (insertError) throw insertError;

      setLoading(false);
      Alert.alert("Sukses", "Akun berhasil dibuat! Silakan Login.");
      navigation.navigate("Login");
    } catch (error) {
      setLoading(false);
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Daftar Akun Baru</Text>
        <Text style={styles.subtitle}>
          Bergabunglah untuk menemukan berbagai event seru!
        </Text>

        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="Nama Lengkap"
            value={fullName}
            onChangeText={setFullName}
          />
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
            placeholder="Password (Min. 8 Karakter)"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            placeholder="Konfirmasi Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white()} />
          ) : (
            <Text style={styles.buttonText}>Daftar</Text>
          )}
        </TouchableOpacity>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Sudah punya akun? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.loginLink}>Masuk di sini</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white() },
  scroll: { padding: 24, justifyContent: "center", flexGrow: 1 },
  title: {
    fontSize: 24,
    fontFamily: "Poppins-Bold",
    color: colors.black(),
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    color: colors.grey(),
    marginBottom: 30,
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
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  loginText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: colors.grey(),
  },
  loginLink: { fontFamily: "Poppins-Bold", fontSize: 13, color: colors.blue() },
});
