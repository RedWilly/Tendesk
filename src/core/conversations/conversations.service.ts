import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { UpdateConversationDto } from './dto/update-conversation.dto';
import { Conversation, ConversationStatus } from './entities/conversation.entity';
import { Message } from '../messages/entities/message.entity';

@Injectable()
export class ConversationsService {
  constructor(
    @InjectRepository(Conversation)
    private readonly conversationsRepository: Repository<Conversation>,
  ) {}

  create(createConversationDto: CreateConversationDto): Promise<Conversation> {
    const conversation = this.conversationsRepository.create(createConversationDto);
    return this.conversationsRepository.save(conversation);
  }

  findAll(): Promise<Conversation[]> {
    return this.conversationsRepository.find();
  }

  findOne(id: string): Promise<Conversation | null> {
    return this.conversationsRepository.findOne({ where: { id }, relations: ['organization', 'customer', 'channel'] });
  }

  findOpenByCustomerAndChannel(customerId: string, channelId: string): Promise<Conversation | null> {
    return this.conversationsRepository.findOne({
      where: {
        customer: { id: customerId },
        channel: { id: channelId },
        status: In([ConversationStatus.OPEN, ConversationStatus.PENDING]),
      },
    });
  }

  async update(id: string, updateConversationDto: UpdateConversationDto): Promise<Conversation | null> {
    await this.conversationsRepository.update(id, updateConversationDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.conversationsRepository.delete(id);
  }

  async updateLastMessage(conversationId: string, message: Message): Promise<void> {
    await this.conversationsRepository.update(conversationId, { lastMessageAt: message.createdAt });
  }
}
