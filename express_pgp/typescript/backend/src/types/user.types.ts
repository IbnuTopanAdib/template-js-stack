/**
 * User entity type definitions.
 * These types represent the users table schema in TypeScript.
 */

/** Represents a user row from the database */
export interface User {
    id: number;
    email: string;
    username: string;
    password: string | null;
    avatar_url: string | null;
    provider: string;
    provider_id: string | null;
    is_verified: boolean;
    created_at: Date;
    updated_at: Date;
}

/** Fields required to create a new user */
export interface CreateUserInput {
    email: string;
    username: string;
    password?: string | null;
    avatar_url?: string | null;
    provider?: string;
    provider_id?: string | null;
    is_verified?: boolean;
}

/** Fields allowed when updating a user */
export interface UpdateUserInput {
    email?: string;
    username?: string;
    password?: string | null;
    avatar_url?: string | null;
    provider?: string;
    provider_id?: string | null;
    is_verified?: boolean;
}

/**
 * Service-layer type definitions.
 * Used by services and controllers for business logic operations.
 */

/** Data required to create a user (service layer) */
export interface CreateUserData {
    email: string;
    username: string;
    password: string;
}

/** Data allowed when updating a user (service layer) */
export interface UpdateUserData {
    email?: string;
    username?: string;
    password?: string;
}

/** User response without password (for API responses) */
export type UserResponse = Omit<User, 'password'>;
