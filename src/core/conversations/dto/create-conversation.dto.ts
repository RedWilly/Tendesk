import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ConversationPriority, ConversationStatus } from '../entities/conversation.entity';

export class CreateConversationDto {
  @IsUUID()
  organizationId: string;

  @IsUUID()
  customerId: string;

  @IsUUID()
  channelId: string;

  @IsEnum(ConversationStatus)
  @IsOptional()
  status?: ConversationStatus;

  @IsEnum(ConversationPriority)
  @IsOptional()
  priority?: ConversationPriority;
}
