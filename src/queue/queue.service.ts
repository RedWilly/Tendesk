import { Injectable, OnModuleInit } from '@nestjs/common';
import { ChannelAdapterFactory } from '../core/channel-adapters/channel-adapter.factory';

@Injectable()
export class QueueService implements OnModuleInit {
  private readonly queue: any[] = [];
  private isProcessing = false;

  constructor(private readonly channelAdapterFactory: ChannelAdapterFactory) {}

  onModuleInit() {
    this.processJobs();
  }

  addJob(job: any) {
    this.queue.push(job);
    if (!this.isProcessing) {
      this.processJobs();
    }
  }

  private async processJobs() {
    if (this.isProcessing || this.queue.length === 0) {
      return;
    }

    this.isProcessing = true;
    const job = this.queue.shift();

    try {
      const adapter = await this.channelAdapterFactory.getAdapter(job.channelId);
      await adapter.receiveMessage(job.payload);
    } catch (error) {
      console.error('Error processing job:', error);
    }

    this.isProcessing = false;
    this.processJobs();
  }
}
