import { StatusFavorite } from "@/enums/favorite.enum";
import { ListUser } from "@/interfaces/user.interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FavoriteState {
    users: ListUser[];
}
const initialState: FavoriteState = {
    users: [
        { id: 1, name: "Nguyễn Văn A", favorite: StatusFavorite.INACTIVE },
        { id: 2, name: "Nguyễn Văn B", favorite: StatusFavorite.ACTIVE },
        { id: 3, name: "Nguyễn Văn C", favorite: StatusFavorite.INACTIVE },
        { id: 4, name: "Nguyễn Văn D", favorite: StatusFavorite.ACTIVE },
        { id: 5, name: "Trần Thị E", favorite: StatusFavorite.INACTIVE },
  ],
};

const favoriteSlice = createSlice({
    name: 'favorite',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<number>) => {
      const user = state.users.find((u) => u.id === action.payload);
      if (user) {
        user.favorite =
          user.favorite === StatusFavorite.ACTIVE
            ? StatusFavorite.INACTIVE
            : StatusFavorite.ACTIVE;
      }
    },
    }
})

export const { toggleFavorite } = favoriteSlice.actions;
export default favoriteSlice.reducer;
