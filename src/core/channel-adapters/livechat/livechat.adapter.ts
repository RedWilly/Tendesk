import { Injectable, NotFoundException } from '@nestjs/common';
import { ChannelType } from '../../channels/entities/channel.entity';
import { ChannelsService } from '../../channels/channels.service';
import { ConversationStatus } from '../../conversations/entities/conversation.entity';
import { ConversationsService } from '../../conversations/conversations.service';
import { Customer } from '../../customers/entities/customer.entity';
import { CustomersService } from '../../customers/customers.service';
import { SenderType } from '../../messages/entities/message.entity';
import { MessagesService } from '../../messages/messages.service';
import { CreateLiveChatMessageDto } from './dto/create-live-chat-message.dto';
import { ChannelAdapter } from '../channel-adapter.interface';
import { Message } from '../../messages/entities/message.entity';

@Injectable()
export class LivechatAdapter implements ChannelAdapter {
  constructor(
    private readonly channelsService: ChannelsService,
    private readonly customersService: CustomersService,
    private readonly conversationsService: ConversationsService,
    private readonly messagesService: MessagesService,
  ) {}

  async receiveMessage(payload: CreateLiveChatMessageDto): Promise<void> {
    const channel = await this.channelsService.findOne(payload.channelId);
    if (!channel || channel.type !== ChannelType.LIVECHAT) {
      throw new NotFoundException('Live chat channel not found');
    }

    const customer = await this.findOrCreateCustomer(payload, channel.organization.id);
    const conversation = await this.findOrCreateConversation(customer, channel.id, channel.organization.id);

    await this.messagesService.create({
      content: payload.content,
      conversationId: conversation.id,
      senderId: customer.id,
      senderType: SenderType.CUSTOMER,
    });
  }

  sendMessage(message: Message): Promise<void> {
    // This will be implemented later, using a WebSocket gateway.
    console.log('Sending message to livechat widget:', message);
    return Promise.resolve();
  }

  private async findOrCreateCustomer(
    dto: CreateLiveChatMessageDto,
    organizationId: string,
  ): Promise<Customer> {
    const existingCustomer = await this.customersService.findOneByPlatformIdentifier(
      'livechat',
      dto.visitorId,
    );

    if (existingCustomer) {
      return existingCustomer;
    }

    return this.customersService.create({
      organizationId,
      name: dto.name,
      email: dto.email,
      platformIdentities: [{ platform: 'livechat', identifier: dto.visitorId }],
    });
  }

  private async findOrCreateConversation(
    customer: Customer,
    channelId: string,
    organizationId: string,
  ) {
    const existingConversation = await this.conversationsService.findOpenByCustomerAndChannel(
      customer.id,
      channelId,
    );

    if (existingConversation) {
      return existingConversation;
    }

    return this.conversationsService.create({
      organizationId,
      customerId: customer.id,
      channelId,
      status: ConversationStatus.OPEN,
    });
  }
}
