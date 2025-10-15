import { useRouter } from "expo-router";
import React from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import PositionForm from "../../../components/PositionForm";
import { usePositions } from "../../../hooks/usePositions";
import { Position } from "../../../types";
import { useAppDispatch } from "@/hooks/useRedux";
import { addOnePosition } from "@/redux/slices/position.slice";
import { getAllPosition } from "@/apis/position.api";

export default function AddPositionScreen() {
    const router = useRouter();
    const { addPosition } = usePositions();
    const dispatch = useAppDispatch();

    const handleAddPosition = async (data: any) => {
  try {
    const newItem = await addPosition(data);
    dispatch(addOnePosition(newItem));

    // Gọi lại API để đồng bộ dữ liệu mới nhất
    await dispatch(getAllPosition());

    Alert.alert("Thành công", "Đã thêm vị trí mới!");
    router.back();
  } catch (error) {
    Alert.alert("Lỗi", "Không thể thêm vị trí mới. Vui lòng thử lại!");
  }
};

    return (
        <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <PositionForm
            onSubmit={handleAddPosition}
            submitButtonText="Thêm vị trí"
        />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
});