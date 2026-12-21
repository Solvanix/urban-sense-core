CREATE TABLE `sx_destination_place` (
  `id` varchar(81) NOT NULL,
  `destination_id` varchar(81) NOT NULL,
  `category` enum('religious_site','heritage_site','museum','craft_site','nature_site','service','other') NOT NULL,
  `name_ar` varchar(160) NOT NULL,
  `name_en` varchar(160),
  `summary` text,
  `latitude` double,
  `longitude` double,
  `status` enum('draft','needs_review','verified','published','archived') NOT NULL,
  `visibility` enum('private','public') NOT NULL,
  `accessibility_json` text NOT NULL,
  `updated_at` timestamp NOT NULL,
  CONSTRAINT `sx_destination_place_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sx_destination_place_review_event` (
  `id` varchar(64) NOT NULL,
  `place_id` varchar(81) NOT NULL,
  `action` enum('created_for_review','request_changes','verify','publish','archive') NOT NULL,
  `from_status` enum('draft','needs_review','verified','published','archived'),
  `to_status` enum('draft','needs_review','verified','published','archived') NOT NULL,
  `actor_id` varchar(128) NOT NULL,
  `occurred_at` timestamp NOT NULL,
  `reason` text,
  `evidence_ref` varchar(500),
  CONSTRAINT `sx_destination_place_review_event_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `sx_destination_place_review_event` ADD CONSTRAINT `sx_destination_place_review_event_place_id_sx_destination_place_id_fk` FOREIGN KEY (`place_id`) REFERENCES `sx_destination_place`(`id`) ON DELETE restrict ON UPDATE cascade;
--> statement-breakpoint
CREATE INDEX `sx_destination_place_status_updated_idx` ON `sx_destination_place` (`status`,`updated_at`);
--> statement-breakpoint
CREATE INDEX `sx_destination_place_destination_idx` ON `sx_destination_place` (`destination_id`);
--> statement-breakpoint
CREATE INDEX `sx_destination_place_review_event_place_time_idx` ON `sx_destination_place_review_event` (`place_id`,`occurred_at`);
