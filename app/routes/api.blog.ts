// @ts-nocheck
import { type ActionFunctionArgs } from '@remix-run/cloudflare';
import { MAX_RESPONSE_SEGMENTS, MAX_TOKENS } from '~/lib/.server/llm/constants';
import { CONTINUE_PROMPT } from '~/lib/.server/llm/prompts';
import { streamText, type Messages, type StreamingOptions } from '~/lib/.server/llm/stream-text';
import SwitchableStream from '~/lib/.server/llm/switchable-stream';
import { getBlogPostPrompt } from '~/lib/.server/llm/prompts';

export async function action(args: ActionFunctionArgs) {
  return blogAction(args);
}

function parseCookies(cookieHeader) {
  const cookies = {};

  const items = cookieHeader.split(";").map(cookie => cookie.trim());

  items.forEach(item => {
    const [name, ...rest] = item.split("=");
    if (name && rest) {
      const decodedName = decodeURIComponent(name.trim());
      const decodedValue = decodeURIComponent(rest.join("=").trim());
      cookies[decodedName] = decodedValue;
    }
  });

  return cookies;
}

async function blogAction({ context, request }: ActionFunctionArgs) {
  const { keyword, surferGuidelines, keywordFacts, model, provider } = await request.json<{
    keyword: string;
    surferGuidelines: string;
    keywordFacts: string;
    model?: string;
    provider?: string;
  }>();

  const cookieHeader = request.headers.get("Cookie");
  const apiKeys = JSON.parse(parseCookies(cookieHeader).apiKeys || "{}");

  const stream = new SwitchableStream();

  try {
    const systemPrompt = getBlogPostPrompt(keyword, surferGuidelines, keywordFacts);
    
    const messages: Messages = [
      {
        role: 'user',
        content: model && provider 
          ? `[MODEL:${model}][PROVIDER:${provider}]Generate a comprehensive, SEO-optimized blog post for a Shopify store about "${keyword}".`
          : `Generate a comprehensive, SEO-optimized blog post for a Shopify store about "${keyword}".`
      }
    ];

    const options: StreamingOptions = {
      toolChoice: 'none',
      apiKeys,
      onFinish: async ({ text: content, finishReason }) => {
        if (finishReason !== 'length') {
          return stream.close();
        }

        if (stream.switches >= MAX_RESPONSE_SEGMENTS) {
          throw Error('Cannot continue message: Maximum segments reached');
        }

        const switchesLeft = MAX_RESPONSE_SEGMENTS - stream.switches;

        console.log(`Reached max token limit (${MAX_TOKENS}): Continuing message (${switchesLeft} switches left)`);

        messages.push({ role: 'assistant', content });
        messages.push({ role: 'user', content: CONTINUE_PROMPT });

        const result = await streamText(messages, context.cloudflare.env, {
          ...options,
          system: systemPrompt,
        });

        return stream.switchSource(result.toAIStream());
      },
    };

    const result = await streamText(messages, context.cloudflare.env, {
      ...options,
      system: systemPrompt,
    }, apiKeys);

    stream.switchSource(result.toAIStream());

    return new Response(stream.readable, {
      status: 200,
      headers: {
        contentType: 'text/plain; charset=utf-8',
      },
    });
  } catch (error) {
    console.log(error);

    if (error.message?.includes('API key')) {
      throw new Response('Invalid or missing API key', {
        status: 401,
        statusText: 'Unauthorized'
      });
    }

    throw new Response(null, {
      status: 500,
      statusText: 'Internal Server Error',
    });
  }
}
