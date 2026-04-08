PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_question_types` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text
);
--> statement-breakpoint
INSERT INTO `__new_question_types`("id", "title") SELECT "id", "title" FROM `question_types`;--> statement-breakpoint
DROP TABLE `question_types`;--> statement-breakpoint
ALTER TABLE `__new_question_types` RENAME TO `question_types`;--> statement-breakpoint
PRAGMA foreign_keys=ON;