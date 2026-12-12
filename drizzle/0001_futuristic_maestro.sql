CREATE TYPE "public"."code_purpose" AS ENUM('email_verification', 'password_reset', 'magic_link');--> statement-breakpoint
CREATE TABLE "verification_codes" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"purpose" "code_purpose" NOT NULL,
	"code_hash" text NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"used_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "subscription_payments" RENAME COLUMN "start_date" TO "period_start";--> statement-breakpoint
ALTER TABLE "subscription_payments" RENAME COLUMN "end_date" TO "period_end";--> statement-breakpoint
ALTER TABLE "subscriptions" RENAME COLUMN "start_date" TO "period_start";--> statement-breakpoint
ALTER TABLE "subscriptions" RENAME COLUMN "end_date" TO "period_end";--> statement-breakpoint
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_item_id_items_id_fk";
--> statement-breakpoint
ALTER TABLE "items" DROP CONSTRAINT "items_category_id_categories_id_fk";
--> statement-breakpoint
ALTER TABLE "subscriptions" DROP CONSTRAINT "subscriptions_plan_id_plans_id_fk";
--> statement-breakpoint
DROP INDEX "one_live_subscription_per_user";--> statement-breakpoint
ALTER TABLE "booking_items" ALTER COLUMN "booking_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "booking_items" ALTER COLUMN "item_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "booking_items" ALTER COLUMN "quantity" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "booking_items" ALTER COLUMN "quantity" SET DEFAULT 1;--> statement-breakpoint
ALTER TABLE "bookings" ALTER COLUMN "user_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "items" ALTER COLUMN "category_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "items" ALTER COLUMN "category_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "items" ALTER COLUMN "quantity" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "plans" ALTER COLUMN "max_active_bookings" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "plans" ALTER COLUMN "max_active_bookings" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "plans" ALTER COLUMN "discount_percentage" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "user_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "subscription_payments" ALTER COLUMN "subscription_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "subscription_payments" ALTER COLUMN "reference" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "subscriptions" ALTER COLUMN "user_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "subscriptions" ALTER COLUMN "plan_id" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "two_factor_enabled" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "verification_codes" ADD CONSTRAINT "verification_codes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "items" ADD CONSTRAINT "items_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "subscriptions" ADD CONSTRAINT "subscriptions_plan_id_plans_id_fk" FOREIGN KEY ("plan_id") REFERENCES "public"."plans"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "one_live_subscription_per_user" ON "subscriptions" USING btree ("user_id") WHERE "subscriptions"."status" in ('trial', 'active', 'inactive');--> statement-breakpoint
ALTER TABLE "bookings" DROP COLUMN "item_id";