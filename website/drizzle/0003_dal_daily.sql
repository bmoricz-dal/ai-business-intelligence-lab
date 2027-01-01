CREATE TABLE IF NOT EXISTS dal_daily (
 day TEXT PRIMARY KEY, digest TEXT NOT NULL UNIQUE CHECK(length(digest)=64),
 article TEXT NOT NULL CHECK(json_valid(article) AND json_extract(article,'$.date')=day),
 approved_at TEXT NOT NULL, published_at TEXT
);
