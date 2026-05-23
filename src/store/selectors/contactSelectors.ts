import { RootState } from '../index';

export const selectContacts = (state: RootState) =>
  state.contacts.contacts;

export const selectContactsLoading = (state: RootState) =>
  state.contacts.loading;

export const selectContactsError = (state: RootState) =>
  state.contacts.error;
