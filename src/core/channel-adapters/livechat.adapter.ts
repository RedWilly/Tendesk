import { Injectable } from '@nestjs/common';
import { MessagesService } from '../messages/messages.service';
import { ChannelAdapter } from './channel-adapter.interface';

@Injectable()
export class LiveChatAdapter implements ChannelAdapter {
  constructor(private readonly messagesService: MessagesService) {}

  async receiveMessage(payload: any): Promise<void> {
    // For live chat, the frontend will call the API directly
    // This method is a placeholder for other channel types
  }

  async sendMessage(message: any): Promise<void> {
    // This will be handled by the EventsGateway
  }
}
