CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS discoveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  planet_index INTEGER,
  discovered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name VARCHAR(100),
  UNIQUE(user_id, galaxy_x, galaxy_y, galaxy_z, star_index, COALESCE(planet_index, -1))
);

CREATE TABLE IF NOT EXISTS bases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  planet_index INTEGER NOT NULL,
  position_x DOUBLE PRECISION NOT NULL,
  position_y DOUBLE PRECISION NOT NULL,
  position_z DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  modules JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS beacons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  planet_index INTEGER,
  position_x DOUBLE PRECISION NOT NULL,
  position_y DOUBLE PRECISION NOT NULL,
  position_z DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  orbit_params JSONB NOT NULL,
  modules JSONB NOT NULL DEFAULT '{}'::jsonb,
  structural_integrity DOUBLE PRECISION NOT NULL DEFAULT 100.0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

CREATE INDEX IF NOT EXISTS idx_discoveries_coords ON discoveries(galaxy_x, galaxy_y, galaxy_z, star_index);
CREATE INDEX IF NOT EXISTS idx_discoveries_user_id ON discoveries(user_id);

CREATE INDEX IF NOT EXISTS idx_bases_coords ON bases(galaxy_x, galaxy_y, galaxy_z, star_index, planet_index);
CREATE INDEX IF NOT EXISTS idx_bases_user_id ON bases(user_id);

CREATE INDEX IF NOT EXISTS idx_beacons_coords ON beacons(galaxy_x, galaxy_y, galaxy_z, star_index);
CREATE INDEX IF NOT EXISTS idx_beacons_user_id ON beacons(user_id);

CREATE INDEX IF NOT EXISTS idx_stations_coords ON stations(galaxy_x, galaxy_y, galaxy_z, star_index);
CREATE INDEX IF NOT EXISTS idx_stations_user_id ON stations(user_id);

CREATE INDEX IF NOT EXISTS idx_discoveries_gin ON discoveries USING GIN ((ARRAY[galaxy_x, galaxy_y, galaxy_z]));
CREATE INDEX IF NOT EXISTS idx_bases_gin ON bases USING GIN ((ARRAY[galaxy_x, galaxy_y, galaxy_z]));
CREATE INDEX IF NOT EXISTS idx_beacons_gin ON beacons USING GIN ((ARRAY[galaxy_x, galaxy_y, galaxy_z]));
CREATE INDEX IF NOT EXISTS idx_stations_gin ON stations USING GIN ((ARRAY[galaxy_x, galaxy_y, galaxy_z]));

CREATE TABLE IF NOT EXISTS planet_ecosystems (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  planet_index INTEGER NOT NULL,
  species JSONB NOT NULL DEFAULT '{}'::jsonb,
  populations JSONB NOT NULL DEFAULT '{}'::jsonb,
  history JSONB NOT NULL DEFAULT '{}'::jsonb,
  carrying_capacity JSONB NOT NULL DEFAULT '{}'::jsonb,
  environment_params JSONB NOT NULL DEFAULT '{}'::jsonb,
  introduced_species TEXT[] NOT NULL DEFAULT '{}',
  last_update_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_balanced BOOLEAN NOT NULL DEFAULT true,
  events JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(galaxy_x, galaxy_y, galaxy_z, star_index, planet_index)
);

CREATE TABLE IF NOT EXISTS biosamples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  planet_index INTEGER NOT NULL,
  species_id VARCHAR(100) NOT NULL,
  analysis_status VARCHAR(20) NOT NULL DEFAULT 'pending',
  analysis_progress DOUBLE PRECISION NOT NULL DEFAULT 0,
  analysis JSONB NOT NULL DEFAULT '{}'::jsonb,
  position_x DOUBLE PRECISION NOT NULL,
  position_y DOUBLE PRECISION NOT NULL,
  collected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  analyzed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS ecosystem_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  galaxy_x INTEGER NOT NULL,
  galaxy_y INTEGER NOT NULL,
  galaxy_z INTEGER NOT NULL,
  star_index INTEGER NOT NULL,
  planet_index INTEGER NOT NULL,
  event_type VARCHAR(50) NOT NULL,
  species_id VARCHAR(100),
  description TEXT NOT NULL,
  severity VARCHAR(20) NOT NULL DEFAULT 'low',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_planet_ecosystems_coords ON planet_ecosystems(galaxy_x, galaxy_y, galaxy_z, star_index, planet_index);
CREATE INDEX IF NOT EXISTS idx_planet_ecosystems_species_gin ON planet_ecosystems USING GIN (species);
CREATE INDEX IF NOT EXISTS idx_planet_ecosystems_populations_gin ON planet_ecosystems USING GIN (populations);

CREATE INDEX IF NOT EXISTS idx_biosamples_user_id ON biosamples(user_id);
CREATE INDEX IF NOT EXISTS idx_biosamples_planet ON biosamples(galaxy_x, galaxy_y, galaxy_z, star_index, planet_index);
CREATE INDEX IF NOT EXISTS idx_biosamples_status ON biosamples(analysis_status);

CREATE INDEX IF NOT EXISTS idx_ecosystem_events_planet ON ecosystem_events(galaxy_x, galaxy_y, galaxy_z, star_index, planet_index);
CREATE INDEX IF NOT EXISTS idx_ecosystem_events_user_id ON ecosystem_events(user_id);
CREATE INDEX IF NOT EXISTS idx_ecosystem_events_type ON ecosystem_events(event_type);
CREATE INDEX IF NOT EXISTS idx_ecosystem_events_created_at ON ecosystem_events(created_at DESC);
