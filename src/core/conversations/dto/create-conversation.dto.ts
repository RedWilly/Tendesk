import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ConversationPriority, ConversationStatus } from '../entities/conversation.entity';

export class CreateConversationDto {
  @ApiProperty({ description: 'The ID of the organization this conversation belongs to.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'The ID of the customer for this conversation.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  customerId: string;

  @ApiProperty({ description: 'The ID of the channel for this conversation.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  channelId: string;

  @ApiProperty({ description: 'The status of the conversation.', enum: ConversationStatus, default: ConversationStatus.OPEN, required: false })
  @IsEnum(ConversationStatus)
  @IsOptional()
  status?: ConversationStatus;

  @ApiProperty({ description: 'The priority of the conversation.', enum: ConversationPriority, default: ConversationPriority.MEDIUM, required: false })
  @IsEnum(ConversationPriority)
  @IsOptional()
  priority?: ConversationPriority;
}
