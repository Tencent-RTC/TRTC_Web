export interface StartAIConversationOption {
  /** AI 对话机器人的 userId，同一 robotId 不能重复 start */
  robotId: string;
}

export interface UpdateAIConversationOption {
  robotId: string;
  /** 'interrupt' 打断机器人；'sendImage' 上传图片 */
  command: 'interrupt' | 'sendImage';
  /** sendImage 时必填 */
  payload?: {
    /** 图片格式，目前仅支持 jpeg */
    format: 'jpeg';
    /** base64 编码的 JPEG（不带 data:image 前缀）。仅当 sync_ack 的 capabilities 包含 vision_capture 时可用 */
    image: string;
  };
}

export interface StopAIConversationOption {
  /** 停止后取消该机器人的 DataChannel 订阅；再次 start 时会等待旧退订完成后重新订阅 */
  robotId: string;
}

export declare class AIConversation {
  start(option: StartAIConversationOption): Promise<void>;
  update(option: UpdateAIConversationOption): Promise<void>;
  stop(option: StopAIConversationOption): Promise<void>;
}

export default AIConversation;
