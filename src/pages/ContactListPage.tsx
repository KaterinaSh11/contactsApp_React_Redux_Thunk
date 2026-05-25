import React, { memo, useState } from "react";
import { useSelector } from "react-redux";
import { Col, Row, Alert, Spinner } from 'react-bootstrap';

import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";

import { ContactDto } from "src/types/dto/ContactDto";

import { selectContacts, selectGroups, selectContactsLoading, selectContactsError } from "src/store/selectors";

export const ContactListPage = memo(() => {
  const contacts = useSelector(selectContacts);
  const groups = useSelector(selectGroups);
  const loading = useSelector(selectContactsLoading);
  const error = useSelector(selectContactsError);

  const [filter, setFilter] = useState<Partial<FilterFormValues>>({});

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    setFilter(fv);
  };

   if (loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
        <div>Загрузка контактов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger">
        {error}
      </Alert>
    );
  }

  let filteredContacts: ContactDto[] = contacts;

  if (filter.name) {
    const name = filter.name.toLowerCase();

    filteredContacts = filteredContacts.filter((contact) =>
      contact.name.toLowerCase().includes(name),
    );
  }

  if (filter.groupId) {
    const group = groups.find((group) => group.id === filter.groupId);

    if (group) {
      filteredContacts = filteredContacts.filter((contact) =>
        group.contactIds.includes(contact.id),
      );
    }
  }

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups}
          initialValues={{}}
          onSubmit={onSubmit}
        />
      </Col>

      <Col>
        <Row xxl={4} className="g-4">
          {filteredContacts.map(contact => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});
