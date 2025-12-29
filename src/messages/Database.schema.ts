import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class User extends Document {
  @Prop({
    required: true,
    unique: true,
  })
  name: string;

  @Prop({
    required: [true, 'this faild is required to be inserted age faild'],
  })
  age: number;
}

export const UserSchema = SchemaFactory.createForClass(User);
