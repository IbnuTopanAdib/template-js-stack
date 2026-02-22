import { db, pgp } from "../infrastructure/database/index.js"

// pg-promise Column Sets for efficient batch operations
const userColumns = new pgp.helpers.ColumnSet(
    [
        "email",
        "username",
        { name: "password", def: null },
        { name: "avatar_url", def: null },
        { name: "provider", def: "local" },
        { name: "provider_id", def: null },
        { name: "is_verified", def: false },
        // 'name' maps to the DB column, 'prop' maps to your JS object
        { name: "last_login_at", prop: "last_login", def: null },
    ],
    { table: "users" },
);

/**
 * User Schema / Repository
 * Provides CRUD operations for the `users` table.
 */
const UserRepository = {
    /**
     * Find all users with optional pagination.
     */
    async findAll(limit = 50, offset = 0) {
        return db.manyOrNone(
            "SELECT * FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2",
            [limit, offset]
        );
    },

    /**
     * Find a single user by ID.
     * Returns `null` if not found.
     */
    async findById(id) {
        return db.oneOrNone("SELECT * FROM users WHERE id = $1", [id]);
    },

    /**
     * Find a single user by email.
     * Returns `null` if not found.
     */
    async findByEmail(email) {
        return db.oneOrNone("SELECT * FROM users WHERE email = $1", [email]);
    },

    /**
     * Find a single user by username.
     * Returns `null` if not found.
     */
    async findByUsername(username) {
        return db.oneOrNone("SELECT * FROM users WHERE username = $1", [
            username,
        ]);
    },

    /**
     * Find a user by OAuth provider and provider ID.
     * Returns `null` if not found.
     */
    async findByProvider(provider, providerId) {
        return db.oneOrNone(
            "SELECT * FROM users WHERE provider = $1 AND provider_id = $2",
            [provider, providerId]
        );
    },

    /**
     * Create a new user.
     * Returns the newly created user with all fields.
     */
    async create(input) {
        const query = pgp.helpers.insert(input, userColumns) + " RETURNING *";
        return db.one(query);
    },

    /**
     * Update an existing user by ID.
     * Only provided fields will be updated; `updated_at` is set automatically.
     * Returns the updated user, or `null` if the ID was not found.
     */
    async update(id, input) {
        const fields = Object.keys(input);
        if (fields.length === 0) {
            return this.findById(id);
        }

        // Build SET clause dynamically from provided fields
        const setClauses = fields.map((field, index) => {
            const paramIndex = index + 2; // $1 is reserved for id
            // Gunakan pgp.as.name() hanya untuk mengamankan nama kolom
            return `${pgp.as.name(field)} = $${paramIndex}`;
        });

        setClauses.push("updated_at = NOW()");

        const values = [id, ...fields.map((f) => input[f])];
        const query = `UPDATE users SET ${setClauses.join(", ")} WHERE id = $1 RETURNING *`;

        return db.oneOrNone(query, values);
    },

    /**
     * Delete a user by ID.
     * Returns `true` if a row was deleted, `false` otherwise.
     */
    async delete(id) {
        const result = await db.result("DELETE FROM users WHERE id = $1", [id]);
        return result.rowCount > 0;
    },

    /**
     * Check if a user with the given email already exists.
     */
    async existsByEmail(email) {
        const result = await db.oneOrNone(
            "SELECT EXISTS(SELECT 1 FROM users WHERE email = $1) AS exists",
            [email]
        );
        return result?.exists ?? false;
    },

    /**
     * Check if a user with the given username already exists.
     */
    async existsByUsername(username) {
        const result = await db.oneOrNone(
            "SELECT EXISTS(SELECT 1 FROM users WHERE username = $1) AS exists",
            [username]
        );
        return result?.exists ?? false;
    },

    /**
     * Count total number of users.
     */
    async count() {
        const result = await db.one(
            "SELECT COUNT(*) AS count FROM users"
        );
        return parseInt(result.count, 10);
    },
};

export default UserRepository;
