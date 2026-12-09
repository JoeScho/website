import React from 'react';
import NextLink from 'next/link';
import { faBackward } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Heading, IconButton } from '@chakra-ui/react';

const HeadingWithBackButton = ({ title }) => (
  <Heading as="h1" my="30px" display="flex" alignItems="center" gap={5}>
    <IconButton
      as={NextLink}
      href="/"
      aria-label="Back to home"
      variant="ghost"
      size="md"
      icon={<FontAwesomeIcon icon={faBackward} />}
    />
    {title}
  </Heading>
);

export default HeadingWithBackButton;
