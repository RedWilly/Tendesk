import { OnEvent } from '@nestjs/event-emitter';
import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Conversation } from '../core/conversations/entities/conversation.entity';
import { Message } from '../core/messages/entities/message.entity';

@WebSocketGateway()
export class EventsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  afterInit(server: Server) {
    console.log('WebSocket Gateway Initialized');
  }

  async handleConnection(client: Socket, ...args: any[]) {
    try {
      const token = client.handshake.auth.token;
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      client.data.agentId = payload.sub;
      client.data.organizationId = payload.organizationId;

      client.join(`agent:${payload.sub}`);
      client.join(`organization:${payload.organizationId}`);

      console.log(`Client connected: ${client.id}, Agent ID: ${payload.sub}`);
    } catch (error) {
      console.log('Client connection failed:', error.message);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    return 'Hello world!';
  }

  @OnEvent('message.created')
  handleMessageCreated({ conversation, savedMessage }: { conversation: Conversation; savedMessage: Message }) {
    this.server.to(`organization:${conversation.organization.id}`).emit('message:new', savedMessage);
  }
}
