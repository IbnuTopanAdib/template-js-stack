import { createApp } from './app.js';
import env from './config/env.js';
import { testConnection } from './infrastructure/database/index.js';
import { logger } from './middleware/logger.middleware.js';

/**
 * Server Bootstrap
 *
 * - Initializes the database connection
 * - Creates and configures the Express app
 * - Starts listening on the configured port
 */
const startServer = async () => {
    try {
        // Test database connection
        await testConnection();

        // Create Express app
        const app = createApp();

        // Start listening
        const port = env.PORT;
        app.listen(port, () => {
            logger.info(`Server is running on port ${port}`);
            logger.info(`Environment: ${env.NODE_ENV}`);
        });
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
