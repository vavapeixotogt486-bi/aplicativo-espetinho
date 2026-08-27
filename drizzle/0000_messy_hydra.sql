CREATE TABLE `orders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`table_number` integer NOT NULL,
	`customer` text NOT NULL,
	`items` text DEFAULT '[]' NOT NULL,
	`total` real DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'open' NOT NULL,
	`payment_method` text,
	`opened_at` text NOT NULL,
	`closed_at` text
);
