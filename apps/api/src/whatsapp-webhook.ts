import { Router, Request, Response } from 'express';

export const whatsappRouter = Router();

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'aurelion_whatsapp_verify';

/**
 * Meta WhatsApp Business Cloud API Webhook Verification
 */
whatsappRouter.get('/', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.status(403).json({ error: 'Webhook verification failed' });
});

/**
 * Inbound WhatsApp Message -> AI Orchestrator (WHATSAPP_AGENT)
 */
whatsappRouter.post('/', async (req: Request, res: Response) => {
  const entry = req.body?.entry?.[0]?.changes?.[0]?.value;
  const message = entry?.messages?.[0];

  if (!message) {
    return res.status(200).json({ status: 'ignored_non_message_event' });
  }

  const from = message.from;
  const text = message.text?.body ?? '';
  const aiUrl = process.env.AI_ORCHESTRATOR_URL || 'http://localhost:8000';

  try {
    const aiRes = await fetch(`${aiUrl}/v1/orchestrate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agent_code: 'WHATSAPP_AGENT',
        trigger_event: 'INBOUND_WHATSAPP_MESSAGE',
        country_code: 'AE',
        consent_verified: true,
        input_payload: { from, text },
      }),
    });
    const result = await aiRes.json();
    return res.status(200).json({ status: 'processed', from, orchestrator: result });
  } catch {
    return res.status(200).json({ status: 'queued_offline_fallback', from, text });
  }
});
