import { relations } from "drizzle-orm";
import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp
} from "drizzle-orm/pg-core";
const users = pgTable("users", {
  id: text("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  name: text("name").notNull(),
  username: text("username").notNull().unique(),
  email: text("email").notNull(),
  avatar: text("avatar").notNull(),
  bio: text("bio").notNull().default(""),
  location: text("location").notNull().default("Brooklyn, NY"),
  neighborhood: text("neighborhood").notNull().default("Williamsburg"),
  lat: doublePrecision("lat").notNull().default(40.7178),
  lng: doublePrecision("lng").notNull().default(-73.9576),
  rating: doublePrecision("rating").notNull().default(5),
  totalSwaps: integer("total_swaps").notNull().default(0),
  memberSince: text("member_since").notNull(),
  responseTime: text("response_time").notNull().default("< 1 hour"),
  badges: jsonb("badges").notNull().default([]),
  isAdmin: boolean("is_admin").notNull().default(false),
  isVerified: boolean("is_verified").notNull().default(false),
  status: text("status").notNull().default("active"),
  ecoImpact: jsonb("eco_impact").notNull(),
  passwordHash: text("password_hash"),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const clothingItems = pgTable("clothing_items", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  subcategory: text("subcategory").notNull(),
  brand: text("brand").notNull(),
  brandTier: text("brand_tier").notNull(),
  size: text("size").notNull(),
  condition: text("condition").notNull(),
  color: text("color").notNull(),
  material: text("material").notNull(),
  originalPrice: integer("original_price").notNull(),
  estimatedValue: integer("estimated_value").notNull(),
  images: jsonb("images").notNull(),
  description: text("description").notNull(),
  city: text("city").notNull(),
  neighborhood: text("neighborhood").notNull(),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  exchangePreference: text("exchange_preference").notNull(),
  status: text("status").notNull().default("available"),
  userId: text("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  createdAt: text("created_at").notNull(),
  tags: jsonb("tags").notNull().default([]),
  viewsCount: integer("views_count").notNull().default(1),
  savedCount: integer("saved_count").notNull().default(0)
});
const swapRequests = pgTable("swap_requests", {
  id: text("id").primaryKey(),
  requesterId: text("requester_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  receiverId: text("receiver_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  requestedItemId: text("requested_item_id").references(() => clothingItems.id, { onDelete: "cascade" }).notNull(),
  offeredItemIds: jsonb("offered_item_ids").notNull(),
  status: text("status").notNull().default("pending"),
  exchangeMethod: text("exchange_method").notNull(),
  meetupLocation: text("meetup_location"),
  courierTracking: text("courier_tracking"),
  courierProvider: text("courier_provider"),
  initialMessage: text("initial_message").notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
  agreementConfirmedByRequester: boolean("agreement_confirmed_by_requester").notNull().default(true),
  agreementConfirmedByReceiver: boolean("agreement_confirmed_by_receiver").notNull().default(false),
  disputeId: text("dispute_id")
});
const chatMessages = pgTable("chat_messages", {
  id: text("id").primaryKey(),
  swapRequestId: text("swap_request_id").references(() => swapRequests.id, { onDelete: "cascade" }).notNull(),
  senderId: text("sender_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  text: text("text").notNull(),
  timestamp: text("timestamp").notNull(),
  type: text("type").notNull().default("text"),
  metadata: jsonb("metadata")
});
const disputes = pgTable("disputes", {
  id: text("id").primaryKey(),
  swapRequestId: text("swap_request_id").notNull(),
  reporterId: text("reporter_id").notNull(),
  reportedUserId: text("reported_user_id").notNull(),
  reason: text("reason").notNull(),
  description: text("description").notNull(),
  status: text("status").notNull().default("open"),
  adminNotes: text("admin_notes"),
  resolution: text("resolution"),
  createdAt: text("created_at").notNull()
});
const savedItems = pgTable(
  "saved_items",
  {
    userId: text("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
    itemId: text("item_id").references(() => clothingItems.id, { onDelete: "cascade" }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull()
  },
  (table) => [primaryKey({ columns: [table.userId, table.itemId] })]
);
const appSettings = pgTable("app_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
const usersRelations = relations(users, ({ many }) => ({
  clothingItems: many(clothingItems),
  requestedSwaps: many(swapRequests, { relationName: "requester" }),
  receivedSwaps: many(swapRequests, { relationName: "receiver" }),
  messages: many(chatMessages),
  savedItems: many(savedItems)
}));
const clothingItemsRelations = relations(clothingItems, ({ one, many }) => ({
  owner: one(users, {
    fields: [clothingItems.userId],
    references: [users.id]
  }),
  swapRequests: many(swapRequests),
  savedBy: many(savedItems)
}));
const swapRequestsRelations = relations(swapRequests, ({ one, many }) => ({
  requester: one(users, {
    fields: [swapRequests.requesterId],
    references: [users.id],
    relationName: "requester"
  }),
  receiver: one(users, {
    fields: [swapRequests.receiverId],
    references: [users.id],
    relationName: "receiver"
  }),
  requestedItem: one(clothingItems, {
    fields: [swapRequests.requestedItemId],
    references: [clothingItems.id]
  }),
  messages: many(chatMessages)
}));
const chatMessagesRelations = relations(chatMessages, ({ one }) => ({
  swapRequest: one(swapRequests, {
    fields: [chatMessages.swapRequestId],
    references: [swapRequests.id]
  }),
  sender: one(users, {
    fields: [chatMessages.senderId],
    references: [users.id]
  })
}));
const savedItemsRelations = relations(savedItems, ({ one }) => ({
  user: one(users, {
    fields: [savedItems.userId],
    references: [users.id]
  }),
  item: one(clothingItems, {
    fields: [savedItems.itemId],
    references: [clothingItems.id]
  })
}));
export {
  appSettings,
  chatMessages,
  chatMessagesRelations,
  clothingItems,
  clothingItemsRelations,
  disputes,
  savedItems,
  savedItemsRelations,
  swapRequests,
  swapRequestsRelations,
  users,
  usersRelations
};
