import React, { memo } from "react";
import { useSelector } from "react-redux";
import { Col, Row } from "react-bootstrap";

import { GroupContactsCard } from "src/components/GroupContactsCard";
import { selectGroups } from "src/store/selectors/groupSelectors";

export const GroupListPage = memo(() => {
  const groups = useSelector(selectGroups);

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
