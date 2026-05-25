import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';

export const LOAD_FAVORITES_REQUEST = 'LOAD_FAVORITES_REQUEST';
export const LOAD_FAVORITES_SUCCESS = 'LOAD_FAVORITES_SUCCESS';
export const LOAD_FAVORITES_ERROR = 'LOAD_FAVORITES_ERROR';

interface LoadFavoritesRequestAction {
  type: typeof LOAD_FAVORITES_REQUEST;
}

interface LoadFavoritesSuccessAction {
  type: typeof LOAD_FAVORITES_SUCCESS;
  payload: FavoriteContactsDto;
}

interface LoadFavoritesErrorAction {
  type: typeof LOAD_FAVORITES_ERROR;
  payload: string;
}

export type FavoriteAction =
  | LoadFavoritesRequestAction
  | LoadFavoritesSuccessAction
  | LoadFavoritesErrorAction;

export interface FavoriteState {
  ids: FavoriteContactsDto;
  loading: boolean;
  error: string | null;
}

const initialState: FavoriteState = {
  ids: [],
  loading: false,
  error: null
};

export const favoriteReducer = (
  state = initialState,
  action: FavoriteAction
): FavoriteState => {
  switch (action.type) {
    case LOAD_FAVORITES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case LOAD_FAVORITES_SUCCESS:
      return {
        ...state,
        loading: false,
        ids: action.payload
      };

    case LOAD_FAVORITES_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
};
