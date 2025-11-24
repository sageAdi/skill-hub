import { Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { User } from 'src/user/schemas/user.schema';

export class Course {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true, ref: typeof User })
  instructorId: Types.ObjectId | User;

  @Prop({ required: true })
  price: number;
}
