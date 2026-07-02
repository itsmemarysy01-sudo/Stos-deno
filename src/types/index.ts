export type User = {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
};

export type Chat = {
  id: number;
  type?: string;
  title?: string;
  username?: string;
};

export type Message = {
  message_id: number;
  from?: User;
  chat: Chat;
  date?: number;
  text?: string;
};

export type TelegramUpdate = {
  update_id: number;
  message?: Message;
  edited_message?: Message;
  callback_query?: any;
};
