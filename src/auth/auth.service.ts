import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AgentsService } from '../core/agents/agents.service';
import { Agent } from '../core/agents/entities/agent.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly agentsService: AgentsService,
    private readonly jwtService: JwtService,
  ) {}

  async validateAgent(email: string, pass: string): Promise<Omit<Agent, 'passwordHash'> | null> {
    const agent = await this.agentsService.findOneByEmail(email);
    if (agent && (await bcrypt.compare(pass, agent.passwordHash))) {
      const { passwordHash, ...result } = agent;
      return result;
    }
    return null;
  }

  async signIn(agent: Omit<Agent, 'passwordHash'>) {
    const payload = { sub: agent.id, organizationId: agent.organization.id };
    return {
      accessToken: this.jwtService.sign(payload),
    };
  }
}
