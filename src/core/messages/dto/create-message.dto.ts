import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { SenderType } from '../entities/message.entity';

export class CreateMessageDto {
  @ApiProperty({ description: 'The content of the message.', example: 'Hello, I need help.' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ description: 'The ID of the conversation this message belongs to.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  conversationId: string;

  @ApiProperty({ description: 'The ID of the sender (agent, customer, etc.).' })
  @IsString()
  senderId: string;

  @ApiProperty({ description: 'The type of the sender.', enum: SenderType })
  senderType: SenderType;
}
