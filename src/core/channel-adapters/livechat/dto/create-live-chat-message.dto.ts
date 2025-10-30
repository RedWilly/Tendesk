import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateLiveChatMessageDto {
  @ApiProperty({ description: 'The ID of the live chat channel.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  @IsNotEmpty()
  channelId: string;

  @ApiProperty({ description: 'A unique identifier for the visitor.', example: 'visitor-12345' })
  @IsString()
  @IsNotEmpty()
  visitorId: string;

  @ApiProperty({ description: 'The content of the message.', example: 'Hello, I need help with my order.' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ description: 'The name of the visitor (optional).', example: 'Jane Doe', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'The email of the visitor (optional).', example: 'jane.doe@example.com', required: false })
  @IsEmail()
  @IsOptional()
  email?: string;
}
