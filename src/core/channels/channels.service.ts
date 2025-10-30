import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateChannelDto } from './dto/create-channel.dto';
import { UpdateChannelDto } from './dto/update-channel.dto';
import { Channel } from './entities/channel.entity';

@Injectable()
export class ChannelsService {
  constructor(
    @InjectRepository(Channel)
    private readonly channelsRepository: Repository<Channel>,
  ) {}

  create(createChannelDto: CreateChannelDto): Promise<Channel> {
    const channel = this.channelsRepository.create(createChannelDto);
    return this.channelsRepository.save(channel);
  }

  findAll(): Promise<Channel[]> {
    return this.channelsRepository.find();
  }

  findOne(id: string): Promise<Channel | null> {
    return this.channelsRepository.findOne({ where: { id }, relations: ['organization'] });
  }

  async update(id: string, updateChannelDto: UpdateChannelDto): Promise<Channel | null> {
    await this.channelsRepository.update(id, updateChannelDto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.channelsRepository.delete(id);
  }
}
