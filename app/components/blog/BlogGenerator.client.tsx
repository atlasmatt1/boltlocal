// @ts-nocheck
import { useState, useRef, useEffect } from 'react';
import { useChat } from 'ai/react';
import { toast } from 'react-toastify';
import { Markdown } from '~/components/chat/Markdown';
import { APIKeyManager } from '~/components/chat/APIKeyManager';
import { IconButton } from '~/components/ui/IconButton';
import { SendButton } from '~/components/chat/SendButton.client';
import { DEFAULT_MODEL, DEFAULT_PROVIDER, PROVIDER_LIST, MODEL_LIST, initializeModelList } from '~/utils/constants';
import Cookies from 'js-cookie';
import type { ProviderInfo } from '~/utils/types';
import { classNames } from '~/utils/classNames';

const TEXTAREA_MIN_HEIGHT = 100;

const ModelSelector = ({ model, setModel, provider, setProvider, modelList, providerList }) => {
  return (
    <div className="mb-4 flex gap-2">
      <select
        value={provider?.name}
        onChange={(e) => {
          setProvider(providerList.find((p) => p.name === e.target.value));
          const firstModel = [...modelList].find((m) => m.provider == e.target.value);
          setModel(firstModel ? firstModel.name : '');
        }}
        className="flex-1 p-2 rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-prompt-background text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-bolt-elements-focus transition-all"
      >
        {providerList.map((provider) => (
          <option key={provider.name} value={provider.name}>
            {provider.name}
          </option>
        ))}
      </select>
      <select
        key={provider?.name}
        value={model}
        onChange={(e) => setModel(e.target.value)}
        style={{ maxWidth: '70%' }}
        className="flex-1 p-2 rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-prompt-background text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-bolt-elements-focus transition-all"
      >
        {[...modelList]
          .filter((e) => e.provider == provider?.name && e.name)
          .map((modelOption) => (
            <option key={modelOption.name} value={modelOption.name}>
              {modelOption.label}
            </option>
          ))}
      </select>
    </div>
  );
};

export function BlogGenerator() {
  const [keyword, setKeyword] = useState('');
  const [surferGuidelines, setSurferGuidelines] = useState('');
  const [keywordFacts, setKeywordFacts] = useState('');
  const [model, setModel] = useState(() => {
    const savedModel = Cookies.get('selectedModel');
    return savedModel || DEFAULT_MODEL;
  });
  const [provider, setProvider] = useState(() => {
    const savedProvider = Cookies.get('selectedProvider');
    return PROVIDER_LIST.find(p => p.name === savedProvider) || DEFAULT_PROVIDER;
  });
  const [modelList, setModelList] = useState(MODEL_LIST);
  const [apiKeys, setApiKeys] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const guidelinesTextareaRef = useRef<HTMLTextAreaElement>(null);
  const factsTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const storedApiKeys = Cookies.get('apiKeys');
      if (storedApiKeys) {
        const parsedKeys = JSON.parse(storedApiKeys);
        if (typeof parsedKeys === 'object' && parsedKeys !== null) {
          setApiKeys(parsedKeys);
        }
      }
    } catch (error) {
      console.error('Error loading API keys from cookies:', error);
      Cookies.remove('apiKeys');
    }

    initializeModelList().then((modelList) => {
      setModelList(modelList);
    });
  }, []);

  const updateApiKey = (provider: string, key: string) => {
    try {
      const updatedApiKeys = { ...apiKeys, [provider]: key };
      setApiKeys(updatedApiKeys);
      Cookies.set('apiKeys', JSON.stringify(updatedApiKeys), {
        expires: 30,
        secure: true,
        sameSite: 'strict',
        path: '/',
      });
    } catch (error) {
      console.error('Error saving API keys to cookies:', error);
    }
  };

  const { messages, isLoading, stop, append, setMessages } = useChat({
    api: '/api/blog',
    body: {
      keyword,
      surferGuidelines,
      keywordFacts,
      model,
      provider: provider?.name,
      apiKeys,
    },
    onError: (error) => {
      toast.error('Error generating blog post: ' + (error.message || 'Unknown error'));
      setIsGenerating(false);
    },
    onFinish: () => {
      setIsGenerating(false);
    },
  });

  const handleGenerate = async () => {
    if (!keyword.trim()) {
      toast.error('Please enter a keyword');
      return;
    }
    if (!surferGuidelines.trim()) {
      toast.error('Please enter SurferSEO guidelines');
      return;
    }
    if (!keywordFacts.trim()) {
      toast.error('Please enter keyword facts');
      return;
    }

    setIsGenerating(true);
    if (setMessages) {
      setMessages([]);
    }
    
    await append({
      role: 'user',
      content: `Generate blog post for keyword: ${keyword}`,
    });
  };

  const handleStop = () => {
    stop();
    setIsGenerating(false);
  };

  const canGenerate = keyword.trim() && surferGuidelines.trim() && keywordFacts.trim() && !isLoading;

  return (
    <div className="flex flex-col h-full w-full bg-bolt-elements-background-depth-1">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-bolt-elements-textPrimary mb-2">
            Shopify Blog Post Generator
          </h1>
          <p className="text-lg text-bolt-elements-textSecondary mb-8">
            Generate SEO-optimized blog posts using SurferSEO guidelines and keyword research
          </p>

          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-bolt-elements-textPrimary mb-2">
                Target Keyword *
              </label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g., best running shoes for beginners"
                className="w-full p-3 rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-prompt-background text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-bolt-elements-focus transition-all"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-bolt-elements-textPrimary mb-2">
                SurferSEO Guidelines *
              </label>
              <textarea
                ref={guidelinesTextareaRef}
                value={surferGuidelines}
                onChange={(e) => setSurferGuidelines(e.target.value)}
                placeholder="Paste your SurferSEO content guidelines here (word count, heading structure, keyword density, etc.)"
                className="w-full p-3 rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-prompt-background text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-bolt-elements-focus transition-all resize-none"
                style={{ minHeight: TEXTAREA_MIN_HEIGHT }}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-bolt-elements-textPrimary mb-2">
                Keyword Facts & Research *
              </label>
              <textarea
                ref={factsTextareaRef}
                value={keywordFacts}
                onChange={(e) => setKeywordFacts(e.target.value)}
                placeholder="Enter keyword research facts, statistics, related topics, and important information to include"
                className="w-full p-3 rounded-lg border border-bolt-elements-borderColor bg-bolt-elements-prompt-background text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-bolt-elements-focus transition-all resize-none"
                style={{ minHeight: TEXTAREA_MIN_HEIGHT }}
                disabled={isLoading}
              />
            </div>

            <ModelSelector
              model={model}
              setModel={setModel}
              provider={provider}
              setProvider={setProvider}
              modelList={modelList}
              providerList={PROVIDER_LIST}
            />

            {provider && (
              <APIKeyManager
                provider={provider}
                apiKey={apiKeys[provider.name] || ''}
                setApiKey={(key) => updateApiKey(provider.name, key)}
              />
            )}

            <div className="flex justify-end">
              <button
                onClick={isGenerating ? handleStop : handleGenerate}
                disabled={!canGenerate && !isGenerating}
                className={classNames(
                  'px-6 py-3 rounded-lg font-medium transition-all',
                  isGenerating
                    ? 'bg-bolt-elements-item-backgroundAccent text-bolt-elements-item-contentAccent hover:opacity-90'
                    : canGenerate
                    ? 'bg-bolt-elements-focus text-white hover:opacity-90'
                    : 'bg-bolt-elements-background-depth-2 text-bolt-elements-textTertiary cursor-not-allowed'
                )}
              >
                {isGenerating ? 'Stop Generation' : 'Generate Blog Post'}
              </button>
            </div>
          </div>

          {messages.length > 0 && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-bolt-elements-textPrimary mb-4">Generated Blog Post</h2>
              <div className="bg-bolt-elements-background-depth-2 rounded-lg p-6 border border-bolt-elements-borderColor">
                {messages.map((message, index) => (
                  <div key={index} className="mb-4">
                    {message.role === 'assistant' && (
                      <div className="prose prose-invert max-w-none">
                        <Markdown>{message.content}</Markdown>
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-center gap-2 text-bolt-elements-textSecondary">
                    <div className="i-svg-spinners:90-ring-with-bg text-bolt-elements-loader-progress text-xl animate-spin"></div>
                    <span>Generating blog post...</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
