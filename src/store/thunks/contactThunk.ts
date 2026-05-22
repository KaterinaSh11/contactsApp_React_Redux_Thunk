import { Dispatch } from 'redux';
import { DATA_CONTACT } from 'src/__data__';

import {
  loadContactsRequest,
  loadContactsSuccess,
  loadContactsError
} from '../actions/contactActions';

export const fetchContacts = () => {
  return async (dispatch: Dispatch) => {
    dispatch(loadContactsRequest());

    try {
      await new Promise((resolve) => {
        setTimeout(resolve, 1000);
      });

      dispatch(loadContactsSuccess(DATA_CONTACT));
    } catch {
      dispatch(loadContactsError('Ошибка загрузки контактов'));
    }
  };
};
