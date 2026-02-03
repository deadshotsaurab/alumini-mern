import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, AlumnusBio } from '../models/index.js';

/**
 * Login user
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials. Please check your email and password."
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials. Please try again."
      });
    }

    // JWT token
    const token = jwt.sign(
      { id: user.id, role: user.type },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Set secure cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    // Response
    res.status(200).json({
      success: true,
      message: "Login successful!",
      user: {
        id: user.id,
        type: user.type,
        name: user.name,
        alumnusId: user.alumnus_id
      },
      token
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
}

/**
 * Signup user
 */
export async function signup(req, res, next) {
  try {
    const { name, email, password, userType, course_id } = req.body;

    // Validation
    if (!name || !email || !password || !userType) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, email, password, userType) are required."
      });
    }

    // Check duplicate email
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let newUser;
    if (userType === 'alumni') {
      // Create alumni bio first
      const bio = await AlumnusBio.create({ 
        name, 
        email, 
        course_id: course_id || 1,
        status: 1 
      });
      
      // Create user account
      newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        type: 'Alumnus',
        alumnus_id: bio.id
      });
    } else {
      // Create regular user (student/faculty)
      newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        type: userType === 'student' ? 'Student' : 
              userType === 'faculty' ? 'Faculty' : 'Alumnus'
      });
    }

    res.status(201).json({
      success: true,
      message: "Signup successful! Welcome aboard.",
      user: { 
        id: newUser.id, 
        name: newUser.name, 
        type: newUser.type,
        email: newUser.email
      }
    });

  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ 
      success: false, 
      message: "Internal server error",
      error: err.message 
    });
  }
}

/**
 * Logout user
 */
export function logout(req, res) {
  res.clearCookie('token');
  res.status(200).json({
    success: true,
    message: "You have been logged out successfully."
  });
}