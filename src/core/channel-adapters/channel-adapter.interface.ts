export interface ChannelAdapter {
  receiveMessage(payload: any): Promise<void>;
  sendMessage(message: any): Promise<void>;
}
