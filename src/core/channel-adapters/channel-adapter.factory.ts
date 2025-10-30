import { Injectable } from '@nestjs/common';
import { ChannelsService } from '../channels/channels.service';
import { ChannelType } from '../channels/entities/channel.entity';
import { ChannelAdapter } from './channel-adapter.interface';
import { LivechatAdapter } from './livechat/livechat.adapter';

@Injectable()
export class ChannelAdapterFactory {
  constructor(
    private readonly channelsService: ChannelsService,
    private readonly livechatAdapter: LivechatAdapter,
  ) {}

  async getAdapter(channelId: string): Promise<ChannelAdapter> {
    const channel = await this.channelsService.findOne(channelId);
    if (!channel) {
      throw new Error('Channel not found');
    }

    switch (channel.type) {
      case ChannelType.LIVECHAT:
        return this.livechatAdapter;
      // Add other channel types here
      default:
        throw new Error('Unsupported channel type');
    }
  }
}
