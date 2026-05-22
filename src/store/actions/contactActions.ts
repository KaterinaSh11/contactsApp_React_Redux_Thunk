import { ContactDto } from 'src/types/dto/ContactDto';
import {
  LOAD_CONTACTS_REQUEST,
  LOAD_CONTACTS_SUCCESS,
  LOAD_CONTACTS_ERROR
} from '../types/contactTypes';

export const loadContactsRequest = () => ({
  type: LOAD_CONTACTS_REQUEST
});

export const loadContactsSuccess = (contacts: ContactDto[]) => ({
  type: LOAD_CONTACTS_SUCCESS,
  payload: contacts
});

export const loadContactsError = (error: string) => ({
  type: LOAD_CONTACTS_ERROR,
  payload: error
});
