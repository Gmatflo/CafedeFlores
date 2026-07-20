'use client';

import { useState, useCallback } from 'react';
import type { ChatMessage, FAQRule } from '@/types';
import { faqRules, fallbackResponse } from '@/data/site-content';

/**
 * Hook para el chatbot basado en reglas/FAQ.
 *
 * Arquitectura desacoplada: para conectar a una API real (OpenAI/Claude),
 * solo necesitas reemplazar la función `getResponse` por una llamada async
 * al endpoint, sin cambiar la interfaz del hook.
 */
export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      content:
      '¡Hola! ☕ Soy el asistente virtual de Café de Flores. Puedo ayudarte con información sobre nuestros horarios, ubicación, menú y cómo hacer un pedido. ¿En qué te puedo ayudar?',
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  /**
   * Busca la respuesta adecuada en las reglas FAQ.
   * Para conectar a una API, reemplaza esta función por:
   *   const getResponse = async (input: string): Promise<string> => {
   *     const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: input }) });
   *     const data = await res.json();
   *     return data.reply;
   *   };
   */
  const getResponse = useCallback((input: string): string => {
    const normalizedInput = input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const matchedRule = faqRules.find((rule: FAQRule) =>
      rule.keywords.some((keyword) => {
        const normalizedKeyword = keyword.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return normalizedInput.includes(normalizedKeyword);
      })
    );

    return matchedRule ? matchedRule.response : fallbackResponse;
  }, []);

  const sendMessage = useCallback(
    (content: string) => {
      if (!content.trim()) return;

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: content.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      // Simular delay de "escritura" para UX natural
      setTimeout(() => {
        const responseText = getResponse(content);
        const botMessage: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: 'bot',
          content: responseText,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
      }, 600 + Math.random() * 400);
    },
    [getResponse]
  );

  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'bot',
        content:
          '¡Hola! ☕ Soy el asistente virtual de Café de Flores. ¿En qué te puedo ayudar?',
        timestamp: new Date(),
      },
    ]);
  }, []);

  return { messages, isTyping, sendMessage, clearMessages };
}
