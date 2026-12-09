import React from 'react';
import {
  Flex,
  UnorderedList,
  ListItem,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Tag,
  TagCloseButton,
  Box,
  Text,
  useColorModeValue,
  Input,
} from '@chakra-ui/react';
import { matchSorter } from 'match-sorter';
import workHistory, { tech } from '../data/work';
import HeadingWithBackButton from '../components/HeadingWithBackButton';

const allTech = [...new Set(Object.values(tech))];
const columnWidth = { base: '90%', md: '60%' };

const getMatchingRoleIndexes = (searchTags) => workHistory
  .map((role, index) => (searchTags.every((t) => role.tech.includes(t)) ? index : -1))
  .filter((index) => index !== -1);

export default function Work() {
  const tagHoverBackground = useColorModeValue('gray.300', 'gray.500');

  const [searchTags, setSearchTags] = React.useState([]);
  const [query, setQuery] = React.useState('');
  const [expanded, setExpanded] = React.useState([]);

  const suggestions = query.length > 1
    ? matchSorter(allTech.filter((t) => !searchTags.includes(t)), query)
    : [];

  const updateTags = (tags) => {
    setSearchTags(tags);
    setExpanded(tags.length ? getMatchingRoleIndexes(tags) : []);
  };

  const addTag = (tag) => {
    if (!searchTags.includes(tag)) updateTags([...searchTags, tag]);
    setQuery('');
  };

  const removeTag = (tag) => updateTags(searchTags.filter((t) => t !== tag));

  const handleKeyDown = (event) => {
    if (event.key === 'Backspace' && query === '' && searchTags.length) {
      updateTags(searchTags.slice(0, -1));
    } else if (event.key === 'Enter' && suggestions.length) {
      event.preventDefault();
      addTag(suggestions[0]);
    }
  };

  const noMatches = searchTags.length > 0 && getMatchingRoleIndexes(searchTags).length === 0;

  return (
    <Flex as="main" minHeight='90vh' mx="5%" alignItems='center' justifyContent='center' flexDirection='column'>
      <HeadingWithBackButton title='Work History' />

      <Flex width={columnWidth} borderBottom="1px" mb={2} flexWrap="wrap" alignItems="center">
        {searchTags.map((t) => (
          <Tag mx={1} py={1} mb={2} key={t}>
            {t}
            <TagCloseButton aria-label={`Remove ${t}`} onClick={() => removeTag(t)} />
          </Tag>
        ))}
        <Input
          flex="1"
          minWidth="150px"
          variant="unstyled"
          aria-label="Filter roles by technology"
          placeholder={searchTags.length ? '' : "Search for technologies I've used. E.g. 'NodeJS'"}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          mb={2}
          ml={1}
        />
      </Flex>

      <Flex width={columnWidth} mb={2} flexWrap="wrap">
        {suggestions.map((match) => (
          <Tag
            as="button"
            type="button"
            mx={1}
            mb={2}
            cursor='pointer'
            _hover={{ backgroundColor: tagHoverBackground }}
            key={match}
            onClick={() => addTag(match)}
          >
            {match}
          </Tag>
        ))}
      </Flex>

      {noMatches && (
        <Text mb={4}>No roles use all of those together. Try removing a tag.</Text>
      )}

      <Accordion
        width={columnWidth}
        mb={30}
        allowMultiple
        index={expanded}
        onChange={setExpanded}
      >
        {workHistory.map((role) => (
          <AccordionItem key={`${role.title}${role.company}${role.date}`}>
            <h2>
              <AccordionButton>
                <Box flex="1" textAlign="left" mr={5}>
                  <strong>{role.title}</strong> @ {role.company}
                </Box>
                <Tag marginLeft='auto' py={1} width={{ base: '30%', md: 'auto' }}>
                  {role.date}
                </Tag>
                <AccordionIcon />
              </AccordionButton>
            </h2>

            <AccordionPanel pb={4}>
              <UnorderedList mb={4}>
                {role.description.map(
                  (description) => <ListItem key={description}>{description}</ListItem>,
                )}
              </UnorderedList>
              {role.tech.map((t) => {
                const selected = searchTags.includes(t);
                return (
                  <Tag
                    mx={1}
                    mb={2}
                    cursor='pointer'
                    _hover={{ backgroundColor: tagHoverBackground }}
                    key={t}
                    backgroundColor={selected ? tagHoverBackground : undefined}
                    onClick={() => (selected ? removeTag(t) : addTag(t))}
                  >
                    {t}
                    {selected && <TagCloseButton aria-label={`Remove ${t}`} />}
                  </Tag>
                );
              })}
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Flex>
  );
}
