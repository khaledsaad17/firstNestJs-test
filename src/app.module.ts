import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MessagesModule } from './messages/messages.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MessagesModule,
    MongooseModule.forRoot(
      'mongodb+srv://khaled_outlook:Habiba01020333@cluster0.m4ug20k.mongodb.net/NestJs',
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
