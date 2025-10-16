import { getMessaging } from 'firebase-admin/messaging';
// Ensure Firebase Admin is initialized
import './dataconnect';

export type PushPayload = {
  tokens: string[];
  notification?: { title?: string; body?: string };
  data?: Record<string, string>;
};

const sendMulticast = async ({ tokens, notification, data }: PushPayload) => {
  if (!Array.isArray(tokens) || tokens.length === 0) return { successCount: 0 };

  const messaging = getMessaging();

  const res = await messaging.sendEachForMulticast({
    tokens,
    notification,
    data,
  });
  return { successCount: res.successCount, failureCount: res.failureCount };
};

export { sendMulticast };
