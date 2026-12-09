import React from 'react';
import NextLink from 'next/link';
import {
  Link, Heading, Text, useColorModeValue,
} from '@chakra-ui/react';

const Card = ({ href, heading, body }) => {
  const cardBackground = useColorModeValue('gray.100', 'gray.700');
  const cardHoverText = useColorModeValue('gray.600', 'gray.100');

  return (
    <Link
      as={NextLink}
      href={href}
      w='48%'
      bg={cardBackground}
      border='1px'
      borderColor={cardBackground}
      borderRadius='md'
      p={3}
      textAlign='left'
      _hover={{
        color: cardHoverText,
        borderColor: cardHoverText,
        textDecoration: 'none',
      }}
    >
      <Heading as="h2" size='md' mb={2}>{heading}</Heading>
      <Text fontSize={{ base: '12px', sm: 'md' }}>
        {body}
      </Text>
    </Link>
  );
};

export default Card;
