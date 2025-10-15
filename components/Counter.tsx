
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { decrease, increase } from "@/redux/slices/counter.slice";
import React from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Counter() {
  // Lấy dữ liệu từ trong store
  const { value } = useAppSelector((state) => state.counter);

  // Bắn dispatch
  const distpatch = useAppDispatch();

  const handleIncrease = () => {
    // Bắn dispatch từ component vào trong reducer (slice)
    distpatch(increase());
  };

  const handleDecrease = () => {
    // Bắn dispatch từ component vào trong reducer (slice)
    distpatch(decrease());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Counter: {value}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.increase]} onPress={handleIncrease}>
          <Text style={styles.buttonText}>Tăng</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.decrease]} onPress={handleDecrease}>
          <Text style={styles.buttonText}>Giảm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 30
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  increase: {
    backgroundColor: "green",
  },
  decrease: {
    backgroundColor: "red",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});