import React, { FC, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';

import { selectContacts } from 'src/store/selectors/contactSelectors';

export const ContactPage: FC = () => {
  const { contactId } = useParams<{ contactId: string }>();

  const contacts = useSelector(selectContacts);

  const contact = useMemo(
    () => contacts.find(({ id }) => id === contactId),
    [contacts, contactId]
  );

  return (
    <Row xxl={3}>
      <Col className="mx-auto">
        {contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
};
