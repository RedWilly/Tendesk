import { Module } from '@nestjs/common';
import { ChannelsModule } from '../channels/channels.module';
import { MessagesModule } from '../messages/messages.module';
import { ChannelAdapterFactory } from './channel-adapter.factory';
import { LivechatAdapterModule } from './livechat/livechat.module';

@Module({
  imports: [ChannelsModule, MessagesModule, LivechatAdapterModule],
  providers: [ChannelAdapterFactory],
  exports: [ChannelAdapterFactory],
})
export class ChannelAdaptersModule {}
