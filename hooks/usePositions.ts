import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";
import { Position, PositionStatus } from "../types";

const STORAGE_KEY = "@positions";

export const usePositions = () => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);

  const getPositions = useCallback(async () => {
    try {
      setLoading(true);
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (!jsonValue) {
        setPositions([]);
        return;
      }

      try {
        const positionsFromStorage = JSON.parse(jsonValue);
        if (Array.isArray(positionsFromStorage)) {
          setPositions(positionsFromStorage);
        } else {
          // nếu dữ liệu không phải mảng, reset về mảng rỗng
          setPositions([]);
        }
      } catch (parseErr) {
        console.error("JSON parse error for positions:", parseErr);
        setPositions([]);
      }
    } catch (e) {
      console.error("Lỗi khi tải danh sách vị trí:", e);
      setPositions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getPositions();
  }, [getPositions]);

  const savePositionsToStorage = async (positionsToSave: Position[]) => {
    try {
      const jsonValue = JSON.stringify(positionsToSave);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
      console.error("Lỗi khi lưu danh sách vị trí:", e);
    }
  };

  // NOTE: trả về `newPosition` để caller (component) có thể chờ kết quả
  const addPosition = async (position: Omit<Position, "id" | "createdAt">) => {
    const newPosition: Position = {
      ...position,
      id: Date.now(), // timestamp làm id đơn giản
      createdAt: new Date().toISOString(),
    };
    const updatedPositions = [...positions, newPosition];
    setPositions(updatedPositions);
    await savePositionsToStorage(updatedPositions);
    return newPosition;
  };

  const updatePosition = async (updatedPosition: Position) => {
    const updatedPositions = positions.map((p) =>
      p.id === updatedPosition.id ? updatedPosition : p
    );
    setPositions(updatedPositions);
    await savePositionsToStorage(updatedPositions);
    return updatedPosition;
  };

  const deletePosition = async (id: number) => {
    const updatedPositions = positions.filter((p) => p.id !== id);
    setPositions(updatedPositions);
    await savePositionsToStorage(updatedPositions);
    return id;
  };

  const getPositionById = (id: number): Position | undefined => {
    return positions.find((p) => p.id === id);
  };

  const togglePositionStatus = async (id: number) => {
    const positionToUpdate = positions.find((p) => p.id === id);
    if (positionToUpdate) {
      const newStatus: PositionStatus =
        positionToUpdate.positionStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";
      const updatedPosition = {
        ...positionToUpdate,
        positionStatus: newStatus,
      };
      await updatePosition(updatedPosition);
      return updatedPosition;
    }
    return undefined;
  };

  return {
    positions,
    loading,
    addPosition,
    updatePosition,
    deletePosition,
    getPositionById,
    togglePositionStatus,
    refreshPositions: getPositions,
  };
};
