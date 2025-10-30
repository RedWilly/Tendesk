import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { Team } from './entities/team.entity';
import { Agent } from '../agents/entities/agent.entity';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamsRepository: Repository<Team>,
    @InjectRepository(Agent)
    private readonly agentsRepository: Repository<Agent>,
  ) {}

  async create(createTeamDto: CreateTeamDto): Promise<Team> {
    const agents = await this.agentsRepository.findBy({ id: In(createTeamDto.agentIds) });
    const team = this.teamsRepository.create({
      ...createTeamDto,
      agents,
    });
    return this.teamsRepository.save(team);
  }

  findAll(): Promise<Team[]> {
    return this.teamsRepository.find({ relations: ['agents'] });
  }

  findOne(id: string): Promise<Team | null> {
    return this.teamsRepository.findOne({ where: { id }, relations: ['agents'] });
  }

  async update(id: string, updateTeamDto: UpdateTeamDto): Promise<Team | null> {
    const team = await this.findOne(id);
    if (!team) {
      return null;
    }

    const { agentIds, ...restOfDto } = updateTeamDto;
    Object.assign(team, restOfDto);

    if (agentIds) {
      const agents = await this.agentsRepository.findBy({ id: In(agentIds) });
      team.agents = agents;
    }

    return this.teamsRepository.save(team);
  }

  async remove(id: string): Promise<void> {
    await this.teamsRepository.delete(id);
  }
}
