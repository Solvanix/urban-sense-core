CREATE TABLE `sx_project_passport` (
  `id` varchar(64) NOT NULL,
  `interest_id` varchar(64) NOT NULL,
  `questionnaire_version` varchar(80) NOT NULL,
  `answers_json` text NOT NULL,
  `consent_data_processing` enum('granted') NOT NULL,
  `created_at` timestamp NOT NULL,
  `updated_at` timestamp NOT NULL,
  CONSTRAINT `sx_project_passport_id` PRIMARY KEY(`id`),
  CONSTRAINT `sx_project_passport_interest_unique` UNIQUE(`interest_id`),
  CONSTRAINT `sx_project_passport_interest_fk` FOREIGN KEY (`interest_id`) REFERENCES `sx_provider_interest`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
);
--> statement-breakpoint
CREATE TABLE `sx_passport_assessment` (
  `id` varchar(64) NOT NULL,
  `profile_id` varchar(64) NOT NULL,
  `questionnaire_version` varchar(80) NOT NULL,
  `scores_json` text NOT NULL,
  `score` int NOT NULL,
  `recorded_at` timestamp NOT NULL,
  CONSTRAINT `sx_passport_assessment_id` PRIMARY KEY(`id`),
  CONSTRAINT `sx_passport_assessment_profile_fk` FOREIGN KEY (`profile_id`) REFERENCES `sx_project_passport`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
);
--> statement-breakpoint
CREATE INDEX `sx_passport_assessment_profile_recorded_idx` ON `sx_passport_assessment` (`profile_id`,`recorded_at`);
