import { RootState } from '../index';

export const selectGroups = (state: RootState) => state.groups.groups;

export const selectGroupsLoading = (state: RootState) => state.groups.loading;

export const selectGroupsError = (state: RootState) => state.groups.error;
