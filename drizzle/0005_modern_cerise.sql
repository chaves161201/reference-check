ALTER TABLE "candidate_profiles" ADD COLUMN "headline_edited" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "experiences" ADD COLUMN "edited" boolean DEFAULT false NOT NULL;