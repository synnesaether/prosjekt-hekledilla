// src/components/Navbar.jsx
import { Box, Flex, Title, Text, Anchor, Menu, UnstyledButton } from '@mantine/core';
import { ChevronDown } from 'tabler-icons-react';
import { Link as RouterLink } from 'react-router-dom';
import theme from '../theme';

function Navbar() {
  return (
    <Box
      bg={theme.colors.background[0]}
      color={theme.colors.text[0]}
      w="100%"
      sx={{ position: 'fixed', top: 0, zIndex: 10 }}
      px="lg"
      py="md"
      shadow="sm"
    >
      {/* Flex container for navbar */}
      <Flex justify="space-between" align="center">
        {/* Logo */}
        <Title
          order={1}
          component={RouterLink}
          to="/"
          fz={theme.fontSizes.logo}
          fw={700}
          c={theme.colors.text[0]}
          sx={{ 
            fontFamily: theme.headings.fontFamily, 
            textDecoration: 'none',
            display: 'inline-block',
            flex: '0 0 auto',
            flexShrink: 0,
          }}
        >
          HEKLEDILLA
        </Title>

        {/* Nav links */}
        <Flex gap="xl" align="center" sx={{ display: 'inline-flex', flexShrink: 0 }}>
          <Anchor component={RouterLink} to="/">Hjem</Anchor>

          {/* Produkter Dropdown */}
          <Menu
            trigger="hover"
            openDelay={100}
            closeDelay={100}
            withinPortal
          >
            <Menu.Target>
              <Anchor component={RouterLink} to="/products">
                Produkter <ChevronDown size={18} />
              </Anchor>
            </Menu.Target>

            <Menu.Dropdown bg={theme.colors.background[0]} sx={{ border: `1px solid ${theme.colors.box[0]}` }}>
              <Menu.Item component={RouterLink} to="/products/purses">Vesker</Menu.Item>
              <Menu.Item component={RouterLink} to="/products/scarves">Skjerf</Menu.Item>
              <Menu.Item component={RouterLink} to="/products/misc">Diverse</Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Anchor component={RouterLink} to="/about">Om</Anchor>
          <Anchor component={RouterLink} to="/contact">Kontakt</Anchor>

        </Flex>
      </Flex>
    </Box>
  );
}

export default Navbar;
