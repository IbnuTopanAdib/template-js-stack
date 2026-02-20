import { createApp } from './app';
import env from '@/config/env';
import { testConnection } from '@infrastructure/database';
import { logger } from './middleware/logger.middleware';

/**
 * Server Bootstrap
 *
 * - Initializes the database connection
 * - Creates and configures the Express app
 * - Starts listening on the configured port
 */
const startServer = async (): Promise<void> => {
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
