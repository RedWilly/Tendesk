import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEmail, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({ description: 'The name of the customer (optional).', example: 'Jane Doe', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'The email of the customer (optional).', example: 'jane.doe@example.com', required: false })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({ description: 'The ID of the organization this customer belongs to.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'Platform-specific identifiers for the customer (optional).', example: [{ platform: 'livechat', identifier: 'visitor-12345' }], required: false })
  @IsArray()
  @IsOptional()
  platformIdentities?: { platform: string; identifier: string }[];
}
