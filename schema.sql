CREATE TABLE IF NOT EXISTS rolls (
 id TEXT PRIMARY KEY,
 roll_key TEXT NOT NULL UNIQUE,
 source TEXT NOT NULL CHECK(source IN ('web','inline','command')),
 skin TEXT NOT NULL CHECK(skin IN ('amethyst','midnight','imperial')),
 value INTEGER NOT NULL CHECK(value BETWEEN 1 AND 6),
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rolls_created ON rolls(created_at);
CREATE TABLE IF NOT EXISTS processed_updates (
 update_id INTEGER PRIMARY KEY,
 state TEXT NOT NULL CHECK(state IN ('processing','done','failed')),
 updated_at TEXT NOT NULL
);
