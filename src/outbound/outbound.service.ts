import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ChannelAdapterFactory } from '../core/channel-adapters/channel-adapter.factory';
import { Message, SenderType } from '../core/messages/entities/message.entity';
import { Conversation } from '../core/conversations/entities/conversation.entity';

@Injectable()
export class OutboundService {
  constructor(private readonly channelAdapterFactory: ChannelAdapterFactory) {}

  @OnEvent('message.created')
  async handleMessageCreated({ conversation, savedMessage }: { conversation: Conversation; savedMessage: Message }) {
    if (savedMessage.senderType === SenderType.AGENT) {
      try {
        const adapter = await this.channelAdapterFactory.getAdapter(conversation.channel.id);
        await adapter.sendMessage(savedMessage);
      } catch (error) {
        console.error(`Failed to send outbound message:`, error);
      }
    }
  }
}
