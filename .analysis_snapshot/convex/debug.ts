import { query } from "./_generated/server";

/**
 * Debug queries to check database state
 */

// List all users in the database
export const listAllUsers = query({
  args: {},
  handler: async (ctx) => {
    const users = await ctx.db.query("users").collect();

    return users.map(user => ({
      _id: user._id,
      email: user.email,
      name: user.name,
      hasPasswordHash: !!user.passwordHash,
      hasPasswordSalt: !!user.passwordSalt,
      passwordHashLength: user.passwordHash?.length || 0,
      passwordSaltLength: user.passwordSalt?.length || 0,
      createdAt: user.createdAt,
    }));
  },
});

// Count users
export const countUsers = query({
  args: {},
  handler: async (ctx) => {
    const users = await ctx.db.query("users").collect();
    return { count: users.length };
  },
});
