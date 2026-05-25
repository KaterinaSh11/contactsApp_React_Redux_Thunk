import { Dispatch } from 'redux';
import { DATA_CONTACT } from 'src/__data__';

import {
  loadFavoritesRequest,
  loadFavoritesSuccess,
  loadFavoritesError
} from '../actions/favoriteActions';

export const fetchFavorites = () => async (dispatch: Dispatch) => {
  dispatch(loadFavoritesRequest());

  try {
    await new Promise(resolve => setTimeout(resolve, 1000));

    dispatch(loadFavoritesSuccess([
      DATA_CONTACT[0].id,
      DATA_CONTACT[1].id,
      DATA_CONTACT[2].id,
      DATA_CONTACT[3].id
    ]));
  } catch {
    dispatch(loadFavoritesError('Ошибка загрузки избранного'));
  }
};
