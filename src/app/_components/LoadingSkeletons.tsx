/**
 * Copyright (C) 2024 Robin Lamberti.
 *
 * This file is part of kino-in-karlsruhe.
 *
 * kino-in-karlsruhe is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * kino-in-karlsruhe is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with kino-in-karlsruhe. If not, see <http://www.gnu.org/licenses/>.
 */

import { Box, Flex, Group, Image, Skeleton, Stack, Title } from "@mantine/core";

import styles from "./Posters.module.css";

export function WeekSkeleton() {
  return <Stack gap="xs">
    <Box role="status" aria-label="Filme werden geladen">
      <Group mb="sm">
        <Group gap="xs">
          <Image src="/clapperboard.png" alt="" h={20} w={20} />
          <Title order={2}>Filme</Title>
        </Group>
        <Skeleton height={36} w={{ base: 36, sm: 220 }} />
        <Skeleton height={20} width={210} visibleFrom="sm" />
      </Group>
      <div className={styles.row}>
        {Array.from({ length: 16 }, (_, index) => <Skeleton key={index} radius="sm" />)}
      </div>
      <Skeleton circle height={34} mx="auto" mt="sm" />
    </Box>
    <Box>
      <Group gap="xs" mb="sm">
        <Image src="/movie-night.png" alt="" h={20} w={20} />
        <Title order={2}>Vorführungen</Title>
      </Group>
      <TimetableSkeleton />
    </Box>
  </Stack>;
}

export function TimetableSkeleton() {
  return <Stack role="status" aria-label="Vorführungen werden geladen">
    <Group gap="xs" wrap="nowrap" style={{ overflow: "hidden" }}>
      {Array.from({ length: 5 }, (_, index) =>
        <Skeleton key={index} height={30} miw={110} maw={140} radius="xl" />
      )}
    </Group>
    <Flex gap="xs">
      <Stack w={50} pt={48} gap={132}>
        {[0, 1, 2, 3].map(hour => <Skeleton key={hour} height={20} />)}
      </Stack>
      {Array.from({ length: 7 }, (_, index) =>
        <Stack key={index} flex={1} visibleFrom={index ? "md" : undefined}>
          <Skeleton height={32} />
          <Skeleton mt={index % 3 * 38} height={68} />
          <Skeleton mt={76} height={68} />
          <Skeleton mt={36} height={68} />
        </Stack>
      )}
    </Flex>
  </Stack>;
}
