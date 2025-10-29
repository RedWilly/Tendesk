import { Conversation } from '../../conversations/entities/conversation.entity';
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

export enum ChannelType {
  TELEGRAM = 'telegram',
  WHATSAPP = 'whatsapp',
  MESSENGER = 'messenger',
  LIVECHAT = 'livechat',
}

@Entity()
export class Channel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: ChannelType,
  })
  type: ChannelType;

  @Column({ type: 'jsonb' })
  credentials: any;

  @ManyToOne(() => Organization, (organization) => organization.channels)
  organization: Organization;

  @OneToMany(() => Conversation, (conversation) => conversation.channel)
  conversations: Conversation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
