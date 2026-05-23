import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';
import {
  LOAD_GROUPS_REQUEST,
  LOAD_GROUPS_SUCCESS,
  LOAD_GROUPS_ERROR
} from '../reducers/groupReducer';

export const loadGroupsRequest = () => ({
  type: LOAD_GROUPS_REQUEST
});

export const loadGroupsSuccess = (
  groups: GroupContactsDto[]
) => ({
  type: LOAD_GROUPS_SUCCESS,
  payload: groups
});

export const loadGroupsError = (
  error: string
) => ({
  type: LOAD_GROUPS_ERROR,
  payload: error
});
