import { User } from '../models/User';
import { IUser } from '../types/index';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { comparePassword, hashPassword } from '../utils/password';

export class AuthService {
  async register(data: Partial<IUser>): Promise<IUser> {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      const error: any = new Error('Email already registered');
      error.status = 400;
      throw error;
    }

    // Hash the password before storing the user
    if (data.password) {
      data.password = await hashPassword(data.password);
    }

    const user = new User(data);
    return await user.save();
  }

  async login(email: string, password: string): Promise<{ user: IUser; accessToken: string; refreshToken: string }> {
    const user = await User.findOne({ email });
    if (!user) {
      const error: any = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }

    if (user.status === 'inactive') {
      const error: any = new Error('Your account is currently deactivated');
      error.status = 403;
      throw error;
    }

    const isMatch = await comparePassword(password, user.password || '');
    if (!isMatch) {
      const error: any = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }

    const payload = { id: user._id.toString(), role: user.role, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return { user, accessToken, refreshToken };
  }

  async refresh(token: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const decoded = verifyRefreshToken(token);
      const user = await User.findById(decoded.id);
      if (!user || user.status === 'inactive') {
        const error: any = new Error('User not found or inactive');
        error.status = 401;
        throw error;
      }

      const payload = { id: user._id.toString(), role: user.role, email: user.email };
      const newAccessToken = generateAccessToken(payload);
      const newRefreshToken = generateRefreshToken(payload);

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (error) {
      const parsedError: any = new Error('Invalid or expired refresh token');
      parsedError.status = 401;
      throw parsedError;
    }
  }

  async getProfile(userId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      const error: any = new Error('User not found');
      error.status = 404;
      throw error;
    }
    return user;
  }
}
