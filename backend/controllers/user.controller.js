import bcrypt from 'bcrypt';
import { User, AlumnusBio } from '../models/index.js';

/**
 * Create a new user (Registration)
 */
export async function createUser(req, res, next) {
  try {
    const { name, email, password, type = 'Alumnus' } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Name, email, and password are required." 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ 
        success: false, 
        message: "User with this email already exists." 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      type,
      alumnus_id: 0
    });

    res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        type: newUser.type
      }
    });

  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error",
      error: err.message 
    });
  }
}

/**
 * List all users
 */
export async function listUsers(req, res, next) {
  try {
    const users = await User.findAll({ order: [['name', 'ASC']] });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
      message: users.length
        ? "Here's the list of all users."
        : "No users found."
    });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Update a user
 */
export async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { name, email, type, password } = req.body;

    if (!id) return res.status(400).json({ success: false, message: "User ID is required." });

    const updates = { name, email, type };

    if (password) {
      updates.password = await bcrypt.hash(password, 10);
    }

    const [updated] = await User.update(updates, { where: { id } });

    if (!updated) return res.status(404).json({ success: false, message: "User not found or no changes made." });

    res.status(200).json({
      success: true,
      message: "User updated successfully."
    });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Delete a user
 */
export async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ success: false, message: "User ID is required." });

    const user = await User.findByPk(id);

    if (!user) return res.status(404).json({ success: false, message: "User not found." });

    // If this user is an alumnus, delete their bio first
    if (user.alumnus_id) {
      await AlumnusBio.destroy({ where: { id: user.alumnus_id } });
    }

    await User.destroy({ where: { id } });

    res.status(200).json({
      success: true,
      message: "User deleted successfully."
    });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}