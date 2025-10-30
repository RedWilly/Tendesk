import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrganizationsModule } from './core/organizations/organizations.module';
import { AgentsModule } from './core/agents/agents.module';
import { TeamsModule } from './core/teams/teams.module';
import { CustomersModule } from './core/customers/customers.module';
import { ConversationsModule } from './core/conversations/conversations.module';
import { ChannelsModule } from './core/channels/channels.module';
import { MessagesModule } from './core/messages/messages.module';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { QueueModule } from './queue/queue.module';
import { ChannelAdaptersModule } from './core/channel-adapters/channel-adapters.module';
import { JwtModule } from '@nestjs/jwt';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { OutboundModule } from './outbound/outbound.module';

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        ssl: { rejectUnauthorized: false }, // Required for cloud databases like Neon
        autoLoadEntities: true,
        synchronize: true, // DEV only, do not use in PROD
      }),
      inject: [ConfigService],
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: parseInt(configService.get<string>('JWT_EXPIRATION_TIME', '3600')),
        },
      }),
      inject: [ConfigService],
      global: true,
    }),
    OrganizationsModule,
    AgentsModule,
    TeamsModule,
    CustomersModule,
    ConversationsModule,
    ChannelsModule,
    MessagesModule,
    AuthModule,
    EventsModule,
    WebhooksModule,
    QueueModule,
    ChannelAdaptersModule,
    OutboundModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
