import { Module } from '@nestjs/common';
import { ChannelsModule } from '../channels/channels.module';
import { MessagesModule } from '../messages/messages.module';
import { ChannelAdapterFactory } from './channel-adapter.factory';
import { LiveChatAdapter } from './livechat.adapter';

@Module({
  imports: [ChannelsModule, MessagesModule],
  providers: [ChannelAdapterFactory, LiveChatAdapter],
  exports: [ChannelAdapterFactory],
})
export class ChannelAdaptersModule {}
