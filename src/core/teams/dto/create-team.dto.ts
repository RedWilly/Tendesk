import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateTeamDto {
  @ApiProperty({ description: 'The name of the team.', example: 'Support Team' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'The ID of the organization this team belongs to.', example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'An array of agent IDs to be included in the team.', example: ['a1b2c3d4-e5f6-7890-1234-567890abcdef'] })
  @IsUUID('4', { each: true })
  agentIds: string[];
}
