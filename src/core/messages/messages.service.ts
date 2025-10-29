import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventsGateway } from '../../events/events.gateway';
import { ConversationsService } from '../conversations/conversations.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { Message } from './entities/message.entity';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private readonly messagesRepository: Repository<Message>,
    private readonly conversationsService: ConversationsService,
    private readonly eventsGateway: EventsGateway,
  ) {}

  async create(createMessageDto: CreateMessageDto): Promise<Message> {
    const message = this.messagesRepository.create(createMessageDto);
    const savedMessage = await this.messagesRepository.save(message);

    await this.conversationsService.updateLastMessage(createMessageDto.conversationId, savedMessage);

    const conversation = await this.conversationsService.findOne(createMessageDto.conversationId);
    if (conversation) {
      this.eventsGateway.server
        .to(`organization:${conversation.organization.id}`)
        .emit('message:new', savedMessage);
    }

    return savedMessage;
  }
}
