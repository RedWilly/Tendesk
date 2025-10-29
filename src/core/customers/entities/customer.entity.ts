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

@Entity()
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  email: string;

  @ManyToOne(() => Organization, (organization) => organization.customers)
  organization: Organization;

  @OneToMany(() => Conversation, (conversation) => conversation.customer)
  conversations: Conversation[];

  @Column({ type: 'jsonb', default: [] })
  platformIdentities: any[];

  @Column({ type: 'text', array: true, default: [] })
  tags: string[];

  @Column({ type: 'jsonb', default: {} })
  customFields: any;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
