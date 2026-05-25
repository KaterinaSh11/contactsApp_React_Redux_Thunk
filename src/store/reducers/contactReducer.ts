import { ContactDto } from 'src/types/dto/ContactDto';
import {
  ContactAction,
  LOAD_CONTACTS_REQUEST,
  LOAD_CONTACTS_SUCCESS,
  LOAD_CONTACTS_ERROR
} from '../types/contactTypes';

interface ContactState {
  contacts: ContactDto[];
  loading: boolean;
  error: string | null;
}

const initialState: ContactState = {
  contacts: [],
  loading: false,
  error: null
};

export const contactReducer = (
  state = initialState,
  action: ContactAction
): ContactState => {
  switch (action.type) {
    case LOAD_CONTACTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case LOAD_CONTACTS_SUCCESS:
      return {
        ...state,
        loading: false,
        contacts: action.payload
      };

    case LOAD_CONTACTS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
};
