import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { Col, Row } from 'react-bootstrap';

import { ContactCard } from 'src/components/ContactCard';

import { selectContacts } from 'src/store/selectors/contactSelectors';
import { selectFavoriteIds } from 'src/store/selectors/favoriteSelectors';

export const FavoritListPage = memo(() => {
  const contacts = useSelector(selectContacts);
  const favoriteIds = useSelector(selectFavoriteIds);

  const favoriteContacts = contacts.filter(({ id }) =>
    favoriteIds.includes(id)
  );

  return (
    <Row xxl={4} className="g-4">
      {favoriteContacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard
            contact={contact}
            withLink
          />
        </Col>
      ))}
    </Row>
  );
});
