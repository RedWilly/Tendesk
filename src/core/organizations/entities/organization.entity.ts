import { Agent } from '../../agents/entities/agent.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { Conversation } from '../../conversations/entities/conversation.entity';
import { Customer } from '../../customers/entities/customer.entity';
import { Team } from '../../teams/entities/team.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @OneToMany(() => Agent, (agent) => agent.organization)
  agents: Agent[];

  @OneToMany(() => Team, (team) => team.organization)
  teams: Team[];

  @OneToMany(() => Customer, (customer) => customer.organization)
  customers: Customer[];

  @OneToMany(() => Channel, (channel) => channel.organization)
  channels: Channel[];

  @OneToMany(() => Conversation, (conversation) => conversation.organization)
  conversations: Conversation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
