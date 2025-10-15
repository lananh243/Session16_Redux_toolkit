import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { AntDesign, FontAwesome6 } from "@expo/vector-icons";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { toggleFavorite } from "@/redux/slices/favorite.slice";
import { StatusFavorite } from "@/enums/favorite.enum";

export default function Favorites() {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.favorite.users);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>List Favorites User</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>UserName:</Text>
              <Text style={styles.name}>{item.name}</Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Favorites:</Text>

              <TouchableOpacity onPress={() => dispatch(toggleFavorite(item.id))}>
                {item.favorite === StatusFavorite.ACTIVE ? (
                  <AntDesign name="heart" size={22} color="red" />
                ) : (
                  <FontAwesome6 name="question" size={22} color="#777" />
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
    color: "#222",
  },
  card: {
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingVertical: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  label: {
    fontSize: 15,
    color: "#555",
    fontWeight: "500",
    width: 90,
  },
  name: {
    fontSize: 15,
    color: "#000",
    fontWeight: "600",
  },
});
