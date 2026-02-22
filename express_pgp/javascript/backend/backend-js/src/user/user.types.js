/**
 * User entity type definitions via JSDoc.
 * These types represent the users table schema.
 */

/**
 * Represents a user row from the database
 * @typedef {Object} User
 * @property {number} id
 * @property {string} email
 * @property {string} username
 * @property {string|null} password
 * @property {string|null} avatar_url
 * @property {string} provider
 * @property {string|null} provider_id
 * @property {boolean} is_verified
 * @property {Date} created_at
 * @property {Date} updated_at
 */

/**
 * Fields required to create a new user 
 * @typedef {Object} CreateUserInput
 * @property {string} email
 * @property {string} username
 * @property {string|null} [password]
 * @property {string|null} [avatar_url]
 * @property {string} [provider]
 * @property {string|null} [provider_id]
 * @property {boolean} [is_verified]
 */

/**
 * Fields allowed when updating a user
 * @typedef {Object} UpdateUserInput
 * @property {string} [email]
 * @property {string} [username]
 * @property {string|null} [password]
 * @property {string|null} [avatar_url]
 * @property {string} [provider]
 * @property {string|null} [provider_id]
 * @property {boolean} [is_verified]
 */

/**
 * Data required to create a user (service layer)
 * @typedef {Object} CreateUserData
 * @property {string} email
 * @property {string} username
 * @property {string} password
 */

/**
 * Data allowed when updating a user (service layer)
 * @typedef {Object} UpdateUserData
 * @property {string} [email]
 * @property {string} [username]
 * @property {string} [password]
 */

/**
 * User response without password (for API responses)
 * @typedef {Omit<User, 'password'>} UserResponse
 */

export { };
