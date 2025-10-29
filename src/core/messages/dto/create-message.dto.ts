import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { SenderType } from '../entities/message.entity';

export class CreateMessageDto {
  @IsString()
  @IsNotEmpty()
  content: string;

  @IsUUID()
  conversationId: string;

  @IsString()
  senderId: string;

  senderType: SenderType;
}
