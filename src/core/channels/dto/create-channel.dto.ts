import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ChannelType } from '../entities/channel.entity';

export class CreateChannelDto {
  @ApiProperty({ description: 'The name of the channel.', example: 'My Live Chat' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'The type of the channel.', enum: ChannelType, example: ChannelType.LIVECHAT })
  @IsEnum(ChannelType)
  type: ChannelType;

  @ApiProperty({ description: 'The ID of the organization this channel belongs to.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'The credentials for the channel (structure depends on the channel type).', example: { apiKey: 'your-api-key' } })
  credentials: any;
}
