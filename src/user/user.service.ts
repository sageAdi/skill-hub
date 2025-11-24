import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterUserDto } from './dto/registerUser.dto';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async createUser(registerUserDto: RegisterUserDto) {
    const user = new this.userModel(registerUserDto);
    try {
      return await user.save();
    } catch (error) {
      const mongoError = error as { code?: number };
      if (mongoError.code === 11000) {
        throw new ConflictException('User already exists');
      }
      throw error;
    }
  }

  async getUsers() {
    return await this.userModel.find().select('-password');
  }

  async getUserByEmail(email: string) {
    return await this.userModel.findOne({ email });
  }
}
