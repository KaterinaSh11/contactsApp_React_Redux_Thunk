import React, { memo } from "react";
import { useSelector } from "react-redux";
import { Col, Row } from "react-bootstrap";

import { GroupContactsCard } from "src/components/GroupContactsCard";
import {
  selectGroups,
  selectGroupsLoading,
  selectGroupsError,
} from "src/store/selectors";

export const GroupListPage = memo(() => {
  const groups = useSelector(selectGroups);
  const loading = useSelector(selectGroupsLoading);
  const error = useSelector(selectGroupsError);

  if (loading) {
    return <div>Загрузка групп...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <Row xxl={4}>
      {groups.map((group) => (
        <Col key={group.id}>
          <GroupContactsCard groupContacts={group} withLink />
        </Col>
      ))}
    </Row>
  );
});
