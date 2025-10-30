import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Agent } from './entities/agent.entity';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';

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

  findAll(): Promise<Agent[]> {
    return this.agentsRepository.find();
  }

  findOne(id: string): Promise<Agent | null> {
    return this.agentsRepository.findOneBy({ id });
  }

  async update(id: string, updateAgentDto: UpdateAgentDto): Promise<Agent | null> {
    const { password, ...restOfDto } = updateAgentDto;
    const updatePayload: Partial<Agent> = { ...restOfDto };

    if (password) {
      const salt = await bcrypt.genSalt();
      updatePayload.passwordHash = await bcrypt.hash(password, salt);
    }

    await this.agentsRepository.update(id, updatePayload);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.agentsRepository.delete(id);
  }
}
