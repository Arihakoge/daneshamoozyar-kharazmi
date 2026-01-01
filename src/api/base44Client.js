import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, serverUrl, token, functionsVersion } = appParams;

export const base44 = createClient({
  appId,
  serverUrl,
  token,
  functionsVersion,
  requiresAuth: false, // ⚠️ این حتما باید false باشد
  cookieAuth: false    // ⚠️ برای لوکال هاست بهتر است false باشد تا به مشکل HTTPS نخورید
});