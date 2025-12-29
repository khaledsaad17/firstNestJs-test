import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { User } from './Database.schema';
import { InjectModel } from '@nestjs/mongoose';
import { userDto } from './DTO/database-user.dto';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async create(data: userDto): Promise<User> {
    const { name, age } = data;
    const user = this.userModel.create({
      name,
      age,
    });
    try {
      return (await user).save();
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async findAll(): Promise<User[]> {
    const alluser: User[] = await this.userModel.find();
    return alluser;
  }
}
