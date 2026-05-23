import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';

export const LOAD_GROUPS_REQUEST = 'LOAD_GROUPS_REQUEST';
export const LOAD_GROUPS_SUCCESS = 'LOAD_GROUPS_SUCCESS';
export const LOAD_GROUPS_ERROR = 'LOAD_GROUPS_ERROR';

interface LoadGroupsRequestAction {
  type: typeof LOAD_GROUPS_REQUEST;
}

interface LoadGroupsSuccessAction {
  type: typeof LOAD_GROUPS_SUCCESS;
  payload: GroupContactsDto[];
}

interface LoadGroupsErrorAction {
  type: typeof LOAD_GROUPS_ERROR;
  payload: string;
}

export type GroupAction =
  | LoadGroupsRequestAction
  | LoadGroupsSuccessAction
  | LoadGroupsErrorAction;

export interface GroupState {
  groups: GroupContactsDto[];
  loading: boolean;
  error: string | null;
}

const initialState: GroupState = {
  groups: [],
  loading: false,
  error: null
};

export const groupReducer = (
  state = initialState,
  action: GroupAction
): GroupState => {
  switch (action.type) {
    case LOAD_GROUPS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case LOAD_GROUPS_SUCCESS:
      return {
        ...state,
        loading: false,
        groups: action.payload
      };

    case LOAD_GROUPS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
};
