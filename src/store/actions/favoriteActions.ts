import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';

import {
  LOAD_FAVORITES_REQUEST,
  LOAD_FAVORITES_SUCCESS,
  LOAD_FAVORITES_ERROR
} from '../reducers/favoriteReducer';

export const loadFavoritesRequest = () => ({
  type: LOAD_FAVORITES_REQUEST
});

export const loadFavoritesSuccess = (
  favorites: FavoriteContactsDto
) => ({
  type: LOAD_FAVORITES_SUCCESS,
  payload: favorites
});

export const loadFavoritesError = (
  error: string
) => ({
  type: LOAD_FAVORITES_ERROR,
  payload: error
});
