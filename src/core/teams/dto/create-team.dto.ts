import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateTeamDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID()
  organizationId: string;

  @IsUUID('4', { each: true })
  agentIds: string[];
}
