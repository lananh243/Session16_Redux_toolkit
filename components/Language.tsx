import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function LanguageScreen() {
  const [language, setLanguage] = useState<"vi" | "en">("vi");

  const content = {
    vi: {
      title: "Tiếng Việt",
      description:
        "Đây là một ví dụ đơn giản về việc quản lý ngôn ngữ trong React Native, sử dụng useState để chuyển đổi văn bản.",
      academy: "Học viện Rikkei",
    },
    en: {
      title: "English",
      description:
        "This is a simple demonstration of managing languages in React Native using useState to switch the displayed text content.",
      academy: "Rikkei Academy",
    },
  };

  const current = content[language];

  return (
    <View style={styles.container}>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={language}
          onValueChange={(value) => setLanguage(value)}
          style={styles.picker}
        >
          <Picker.Item label="Tiếng Việt" value="vi" />
          <Picker.Item label="English" value="en" />
        </Picker>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.description}>{current.description}</Text>
        <Text style={styles.academy}>{current.academy}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginBottom: 20,
    overflow: "hidden",
  },
  picker: {
    height: 50,
  },
  textContainer: {
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    color: "#333",
    marginBottom: 10,
  },
  academy: {
    fontSize: 18,
    fontWeight: "700",
  },
});
