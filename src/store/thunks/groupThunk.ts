import { Dispatch } from 'redux';
import { DATA_GROUP_CONTACT } from 'src/__data__';

import {
  loadGroupsRequest,
  loadGroupsSuccess,
  loadGroupsError
} from '../actions/groupActions';

export const fetchGroups = () => {
  return async (dispatch: Dispatch) => {
    dispatch(loadGroupsRequest());

    try {
      await new Promise(resolve =>
        setTimeout(resolve, 1000)
      );

      dispatch(
        loadGroupsSuccess(DATA_GROUP_CONTACT)
      );
    } catch {
      dispatch(
        loadGroupsError('Ошибка загрузки групп')
      );
    }
  };
};
