import { Body, Controller, Get, Post } from '@nestjs/common';
import { User } from './Database.schema';
import { MessagesService } from './messages.service';
import { userDto } from './DTO/database-user.dto';

@Controller('messages')
export class MessagesController {
  constructor(private MessagesService: MessagesService) {}
  @Post()
  createUser(@Body() user: userDto): Promise<User> {
    console.log('this is user value in post ', user);

    return this.MessagesService.create(user);
  }

  @Get()
  finAll(): Promise<User[]> {
    return this.MessagesService.findAll();
  }
}
