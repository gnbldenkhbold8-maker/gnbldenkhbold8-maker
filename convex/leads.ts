import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const subscribe = mutation({
  args: {
    email: v.string(),
    source: v.string(),
  },
  returns: v.object({ success: v.boolean(), message: v.string() }),
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("leads")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (existing) {
      return { success: true, message: "You're already on the list!" };
    }

    await ctx.db.insert("leads", {
      email: args.email,
      source: args.source,
    });

    return { success: true, message: "Thanks! You're on the list 🎉" };
  },
});

export const getLeadCount = query({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const leads = await ctx.db.query("leads").collect();
    return leads.length;
  },
});
