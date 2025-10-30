import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsUUID()
  organizationId: string;

  @IsArray()
  @IsOptional()
  platformIdentities?: { platform: string; identifier: string }[];
}
