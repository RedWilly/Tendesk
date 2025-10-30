import { IsEnum, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ChannelType } from '../entities/channel.entity';

export class CreateChannelDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(ChannelType)
  type: ChannelType;

  @IsUUID()
  organizationId: string;

  credentials: any;
}
