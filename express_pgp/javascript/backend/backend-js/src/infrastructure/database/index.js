import pgPromise from "pg-promise";
import env from "../../config/env.js";

const pgp = pgPromise();

const db = pgp({
    connectionString: env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

async function testConnection() {
    try {
        const connection = await db.connect();
        console.log("Database connected successfully");
        connection.done();
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

export const closeConnection = async () => {
    try {
        await db.$pool.end();
        console.log("Database connections closed");
    } catch (error) {
        console.error("Error closing database connections:", error);
        throw error;
    }
};

export { db, pgp, testConnection };
