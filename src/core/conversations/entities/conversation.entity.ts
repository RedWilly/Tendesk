import { Agent } from '../../agents/entities/agent.entity';
import { Channel } from '../../channels/entities/channel.entity';
import { Customer } from '../../customers/entities/customer.entity';
import { Message } from '../../messages/entities/message.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ConversationStatus {
  OPEN = 'open',
  PENDING = 'pending',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
}

export enum ConversationPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

@Entity()
export class Conversation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ConversationStatus,
    default: ConversationStatus.OPEN,
  })
  status: ConversationStatus;

  @Column({
    type: 'enum',
    enum: ConversationPriority,
    default: ConversationPriority.MEDIUM,
  })
  priority: ConversationPriority;

  @ManyToOne(() => Organization, (organization) => organization.conversations)
  organization: Organization;

  @ManyToOne(() => Customer, (customer) => customer.conversations)
  customer: Customer;

  @ManyToOne(() => Agent, (agent) => agent.assignedConversations, { nullable: true })
  assignedAgent: Agent;

  @ManyToOne(() => Channel, (channel) => channel.conversations)
  channel: Channel;

  @OneToMany(() => Message, (message) => message.conversation)
  messages: Message[];

  @CreateDateColumn()
  lastMessageAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
