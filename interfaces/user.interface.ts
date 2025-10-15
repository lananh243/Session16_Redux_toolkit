import { StatusFavorite } from "@/enums/favorite.enum";

export interface ListUser {
    id: number;
    name: string;
    favorite: StatusFavorite
}