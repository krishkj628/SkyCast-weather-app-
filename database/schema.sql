-- ============================================
-- SkyCast Weather App — MySQL Database Schema
-- ============================================
-- Run with:  mysql -u root -p < database/schema.sql

CREATE DATABASE IF NOT EXISTS weather_app
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE weather_app;

-- Stores every successful search so the app can show "Recent Searches"
CREATE TABLE IF NOT EXISTS search_history (
    id                 INT AUTO_INCREMENT PRIMARY KEY,
    city_name          VARCHAR(100) NOT NULL,
    country_code       VARCHAR(10),
    temperature        DECIMAL(5,2),
    weather_condition   VARCHAR(100),
    searched_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_searched_at (searched_at)
) ENGINE=InnoDB;

-- Scaffolded for a future "save favorite cities" feature (not wired to the
-- API yet — see README "Future Enhancements"). Safe to leave as-is.
CREATE TABLE IF NOT EXISTS favorite_cities (
    id                 INT AUTO_INCREMENT PRIMARY KEY,
    city_name          VARCHAR(100) NOT NULL,
    country_code       VARCHAR(10),
    latitude           DECIMAL(10,6),
    longitude          DECIMAL(10,6),
    added_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_city (city_name, country_code)
) ENGINE=InnoDB;
