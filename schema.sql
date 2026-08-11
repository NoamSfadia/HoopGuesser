-- Basketball Player Guesser Schema

CREATE TABLE players (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  position VARCHAR(10) NOT NULL,          -- PG, SG, SF, PF, C
  nationality VARCHAR(50) DEFAULT 'USA',
  height_cm INT NOT NULL,                 -- e.g. 198
  career_ppg NUMERIC(4,1) NOT NULL,       -- e.g. 30.1
  career_rpg NUMERIC(4,1) NOT NULL,       -- e.g. 6.2
  career_apg NUMERIC(4,1) NOT NULL,       -- e.g. 5.3
  rings INT NOT NULL DEFAULT 0,
  mvp_awards INT NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sample seed data
INSERT INTO players (name, position, nationality, height_cm, career_ppg, career_rpg, career_apg, rings, mvp_awards, is_active) VALUES
  ('Michael Jordan',    'SG', 'USA',      198, 30.1, 6.2, 5.3, 6, 5, false),
  ('LeBron James',      'SF', 'USA',      206, 27.1, 7.5, 7.4, 4, 4, true),
  ('Kobe Bryant',       'SG', 'USA',      198, 25.0, 5.2, 4.7, 5, 1, false),
  ('Shaquille ONeal', 'C',  'USA',      216, 23.7, 10.9,2.5, 4, 1, false),
  ('Magic Johnson',     'PG', 'USA',      206, 19.5, 7.2, 11.2,5, 3, false),
  ('Larry Bird',        'SF', 'USA',      206, 24.3, 10.0,6.3, 3, 3, false),
  ('Tim Duncan',        'PF', 'USA',      211, 19.0, 10.8,3.0, 5, 2, false),
  ('Kareem Abdul-Jabbar','C', 'USA',      218, 24.6, 11.2,3.6, 6, 6, false),
  ('Stephen Curry',     'PG', 'USA',      188, 24.8, 4.7, 6.4, 4, 2, true),
  ('Kevin Durant',      'SF', 'USA',      208, 27.3, 7.0, 4.3, 2, 1, true),
  ('Dirk Nowitzki',     'PF', 'Germany',  213, 20.7, 7.5, 2.4, 1, 1, false),
  ('Hakeem Olajuwon',   'C',  'Nigeria',  213, 21.8, 11.1,2.5, 2, 0, false),
  ('Charles Barkley',   'PF', 'USA',      198, 22.1, 11.7,3.9, 0, 1, false),
  ('Allen Iverson',     'PG', 'USA',      183, 26.7, 3.7, 6.2, 0, 1, false),
  ('Dwyane Wade',       'SG', 'USA',      193, 22.0, 4.7, 5.4, 3, 0, false),
  ('Chris Paul',        'PG', 'USA',      183, 16.4, 4.5, 9.5, 0, 0, false),
  ('Giannis Antetokounmpo','PF','Greece', 211, 21.8, 9.7, 4.8, 1, 2, true),
  ('Nikola Jokic',      'C',  'Serbia',   213, 20.4, 10.5,8.3, 1, 3, true),
  ('Wilt Chamberlain',  'C',  'USA',      216, 30.1, 22.9,4.4, 2, 4, false),
  ('Oscar Robertson',   'PG', 'USA',      196, 25.7, 7.5, 9.5, 1, 1, false);
