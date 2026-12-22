INSERT INTO cards (name, image) VALUES
  ('bells',     './assets/cards/holiday/bells.png'),
  ('cane',      './assets/cards/holiday/cane.png'),
  ('giftbox',   './assets/cards/holiday/giftbox.png'),
  ('ornament',  './assets/cards/holiday/ornament.png'),
  ('snowflake', './assets/cards/holiday/snowflake.png'),
  ('tree',      './assets/cards/holiday/tree.png')
ON CONFLICT (name) DO NOTHING;
