import { Conversation } from '../../conversations/entities/conversation.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum SenderType {
  CUSTOMER = 'customer',
  AGENT = 'agent',
  BOT = 'bot',
  SYSTEM = 'system',
}

@Entity()
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  content: string;

  @Column()
  contentType: string;

  @Column({ type: 'jsonb', default: [] })
  attachments: any[];

  @Column({ type: 'enum', enum: SenderType })
  senderType: SenderType;

  @Column()
  senderId: string;

  @ManyToOne(() => Conversation, (conversation) => conversation.messages)
  conversation: Conversation;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
