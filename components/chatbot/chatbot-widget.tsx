"use client";

import React from "react";
import { useChatbot } from "@/hooks/use-chatbot";
import { ChatbotTrigger } from "./chatbot-trigger";
import { ChatbotPanel } from "./chatbot-panel";

export function ChatbotWidget() {
  const {
    messages,
    isOpen,
    isStreaming,
    isWaitingFirstToken,
    isClearDialogOpen,
    hasUserMessages,
    toast,
    setIsClearDialogOpen,
    toggleOpen,
    closeChatbot,
    sendMessage,
    retryFailedMessage,
    confirmClearChat,
    dismissToast,
  } = useChatbot();

  return (
    <>
      <ChatbotPanel
        isOpen={isOpen}
        messages={messages}
        isStreaming={isStreaming}
        isWaitingFirstToken={isWaitingFirstToken}
        isClearDialogOpen={isClearDialogOpen}
        hasUserMessages={hasUserMessages}
        toast={toast}
        onClose={closeChatbot}
        onRequestClear={() => setIsClearDialogOpen(true)}
        onCancelClear={() => setIsClearDialogOpen(false)}
        onConfirmClear={confirmClearChat}
        onSend={sendMessage}
        onRetry={retryFailedMessage}
        onDismissToast={dismissToast}
      />

      <ChatbotTrigger isOpen={isOpen} onToggle={toggleOpen} />
    </>
  );
}
