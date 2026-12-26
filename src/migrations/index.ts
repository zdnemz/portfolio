import * as migration_20261119_051104 from './20261119_051104';
import * as migration_20261226_184922_project_sections from './20261226_184922_project_sections';

export const migrations = [
  {
    up: migration_20261119_051104.up,
    down: migration_20261119_051104.down,
    name: '20261119_051104',
  },
  {
    up: migration_20261226_184922_project_sections.up,
    down: migration_20261226_184922_project_sections.down,
    name: '20261226_184922_project_sections'
  },
];
