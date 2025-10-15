// src/components/DataView.tsx
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { setViewMode, toggleViewMode } from "@/redux/slices/viewMode.slice";

const sampleData = [
  { id: 1, name: "1" },
  { id: 2, name: "2" },
  { id: 3, name: "3" },
  { id: 4, name: "4" },
  { id: 5, name: "5" },
  { id: 6, name: "6" },
];

export default function DataView() {
  const dispatch = useAppDispatch();

  // 🔹 Lấy trạng thái hiển thị hiện tại từ Redux store
  const viewMode = useAppSelector((state) => state.viewMode.mode);

  // 🔹 Đổi chế độ hiển thị
  const handleToggle = () => dispatch(toggleViewMode());

  return (
    <View style={styles.container}>
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            viewMode === "list" ? styles.activeButton : styles.inactiveButton,
          ]}
          onPress={() => dispatch(setViewMode("list"))}
        >
          <Text
            style={[
              styles.buttonText,
              viewMode === "list" ? styles.activeText : styles.inactiveText,
            ]}
          >
            List mode
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            viewMode === "grid" ? styles.activeButton : styles.inactiveButton,
          ]}
          onPress={() => dispatch(setViewMode("grid"))}
        >
          <Text
            style={[
              styles.buttonText,
              viewMode === "grid" ? styles.activeText : styles.inactiveText,
            ]}
          >
            Grid mode
          </Text>
        </TouchableOpacity>
      </View>


      {/* 🔹 Danh sách dữ liệu */}
      <FlatList
        data={sampleData}
        key={viewMode === "grid" ? "g" : "l"} // Quan trọng: để FlatList render lại đúng layout
        numColumns={viewMode === "grid" ? 2 : 1}
        renderItem={({ item }) => (
          <View style={[styles.item, viewMode === "grid" ? styles.gridItem : styles.listItem]}>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },

  toggleContainer: {
    flexDirection: "row",
    alignSelf: "center",
    marginVertical: 16,
    gap: 20,
    borderRadius: 30,
    padding: 4,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 25,
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#007BFF",
  },
  inactiveButton: {
    backgroundColor: "#E0E0E0",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  activeText: {
    color: "#fff",
  },
  inactiveText: {
    color: "#555",
  },

  item: {
    flex: 1,
    margin: 8,
    padding: 30,
    borderRadius: 8,
    backgroundColor: "red",
    alignItems: "center",
  },
  gridItem: {
    flexBasis: "48%", 
  },
  listItem: {
    flexBasis: "100%", 
  },
  itemText: {
    fontSize: 18,
    fontWeight: "bold",
    color: '#fff'
  },
});
