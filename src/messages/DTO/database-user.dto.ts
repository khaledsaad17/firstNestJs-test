import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class userDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  age: number;
}
