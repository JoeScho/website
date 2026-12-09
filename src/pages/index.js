import React from 'react';
import {
  Flex, Heading, Text,
} from '@chakra-ui/react';
import getGreetings from '../js/getGreetings';
import workHistory from '../data/work';
import Card from '../components/Card';

// Shown in the static HTML. The real greeting depends on the visitor's clock,
// so it is filled in after hydration instead of at build time.
const defaultGreeting = { header: 'Hello!', subheader: 'I hope you\'re having a great day' };

export default function Home() {
  const [{ header, subheader }, setGreeting] = React.useState(defaultGreeting);
  const { company, title } = workHistory[0];

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGreeting(getGreetings());
  }, []);

  return (
    <Flex as="main" minHeight='90vh' mx='5%' alignItems='center' justifyContent='center' flexDirection='column' textAlign='center'>
      <Heading as="h1" mt="30px" size='3xl'>
        {header}
      </Heading>

      <Text fontSize='xl' mb={6}>
        {subheader}
      </Text>

      <Text>I&apos;m Joe, a {title} at <strong>{company}</strong> 🧑‍💻</Text>
      <Text>Passionate about open source, best practices, and mental health.</Text>

      <Flex justifyContent='space-between' my={8} width={{ base: '100%', md: '60%' }}>
        <Card href='/work' heading='Career' body="Check out what I've been up to since I graduated" />
        <Card href='/education' heading='Education' body='Grades, subjects, and cheap noodles' />
      </Flex>
    </Flex>
  );
}
