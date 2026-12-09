import React from 'react';
import { faGithub, faLinkedin, faMedium } from '@fortawesome/free-brands-svg-icons';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  Flex,
  Box,
  IconButton,
  useColorMode,
  useColorModeValue,
} from '@chakra-ui/react';

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joescho/', icon: faLinkedin },
  { label: 'GitHub', href: 'https://github.com/JoeScho', icon: faGithub },
  { label: 'Medium', href: 'https://medium.com/@joescho', icon: faMedium },
];

const Footer = () => {
  const { toggleColorMode, colorMode } = useColorMode();
  const footerBackground = useColorModeValue('gray.100', 'gray.700');

  return (
    <Flex
      as="footer"
      position="relative"
      minHeight="10vh"
      alignItems="center"
      justifyContent="center"
      gap={4}
      bgColor={footerBackground}
    >
      {links.map(({ label, href, icon }) => (
        <IconButton
          key={label}
          as="a"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          variant="ghost"
          size="lg"
          icon={<FontAwesomeIcon icon={icon} size="2x" />}
        />
      ))}
      <Box position="absolute" right="2%">
        <IconButton
          aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          icon={<FontAwesomeIcon icon={colorMode === 'light' ? faSun : faMoon} />}
          variant="ghost"
          onClick={toggleColorMode}
          size="sm"
        />
      </Box>
    </Flex>
  );
};

export default Footer;
