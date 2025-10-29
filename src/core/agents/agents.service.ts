import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Agent } from './entities/agent.entity';
import { CreateAgentDto } from './dto/create-agent.dto'; // This DTO will be created later

@Injectable()
export class AgentsService {
  constructor(
    @InjectRepository(Agent)
    private readonly agentsRepository: Repository<Agent>,
  ) {}

  async findOneByEmail(email: string): Promise<Agent | null> {
    return this.agentsRepository.findOne({ where: { email } });
  }

  async create(createAgentDto: CreateAgentDto): Promise<Agent> {
    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(createAgentDto.password, salt);

    const newAgent = this.agentsRepository.create({
      ...createAgentDto,
      passwordHash,
    });

    return this.agentsRepository.save(newAgent);
  }
}
