import { Module } from '@nestjs/common';
import { CustomersModule } from '../../customers/customers.module';
import { ConversationsModule } from '../../conversations/conversations.module';
import { MessagesModule } from '../../messages/messages.module';
import { ChannelsModule } from '../../channels/channels.module';
import { LivechatController } from './livechat.controller';
import { LivechatAdapter } from './livechat.adapter';

@Module({
  imports: [
    CustomersModule,
    ConversationsModule,
    MessagesModule,
    ChannelsModule,
  ],
  controllers: [LivechatController],
  providers: [LivechatAdapter],
  exports: [LivechatAdapter],
})
export class LivechatAdapterModule {}
