import bcrypt from 'bcrypt';

import { CreateUserData, UpdateUserData, UserResponse } from '../../types/user.types';
import { AppError } from '@middleware/error.middleware';
import UserRepository from '../repositories/user.repository';

/**
 * User Service
 * 
 * Architecture Note:
 * - Contains all business logic for user operations
 * - Interacts directly with Drizzle ORM (no repository layer)
 * - Throws AppError for business logic violations
 * - Returns data without password field for security
 */
class UserService {
    /**
     * Create a new user
     * - Validates email uniqueness
     * - Hashes password before storage
     * - Returns user without password
     */
    async create(data: CreateUserData): Promise<UserResponse> {
        // Check if email already exists
        const existingUser = await UserRepository.findByEmail(data.email);

        if (existingUser) {
            throw new AppError(409, 'Email already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(data.password, 10);

        // Insert user
        const newUser = await UserRepository.create({ ...data, password: hashedPassword });

        if (!newUser) {
            throw new AppError(500, 'Failed to create user');
        }

        // Return user without password
        const { password, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    /**
     * Get all users
     * - Returns all users without passwords
     */
    async getAll(): Promise<UserResponse[]> {
        const allUsers = await UserRepository.findAll();

        // Remove password from all users
        return allUsers.map(({ password, ...user }) => user);
    }

    /**
     * Get user by ID
     * - Throws 404 if user not found
     * - Returns user without password
     */
    async getById(id: number): Promise<UserResponse> {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new AppError(404, 'User not found');
        }

        // Return user without password
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    /**
     * Update user by ID
     * - Validates email uniqueness if email is being updated
     * - Hashes password if password is being updated
     * - Throws 404 if user not found
     * - Returns updated user without password
     */
    async update(id: number, data: UpdateUserData): Promise<UserResponse> {
        // Check if user exists
        const existingUser = await UserRepository.findById(id);

        if (!existingUser) {
            throw new AppError(404, 'User not found');
        }

        // If email is being updated, check uniqueness
        if (data.email && data.email !== existingUser.email) {
            const emailExists = await UserRepository.findByEmail(data.email);

            if (emailExists) {
                throw new AppError(409, 'Email already exists');
            }
        }


        // Hash password if it's being updated
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }

        // Update user
        const updatedUser = await UserRepository.update(id, data);

        if (!updatedUser) {
            throw new AppError(500, 'Failed to update user');
        }

        // Return user without password
        const { password, ...userWithoutPassword } = updatedUser;
        return userWithoutPassword;
    }

    /**
     * Delete user by ID
     * - Throws 404 if user not found
     * - Returns deleted user without password
     */
    async delete(id: number): Promise<UserResponse> {
        // Find user first to return it
        const user = await UserRepository.findById(id);
        if (!user) {
            throw new AppError(404, 'User not found');
        }

        const success = await UserRepository.delete(id);

        if (!success) {
            throw new AppError(500, 'Failed to delete user');
        }

        // Return deleted user without password
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
}

// Export singleton instance
export const userService = new UserService();
