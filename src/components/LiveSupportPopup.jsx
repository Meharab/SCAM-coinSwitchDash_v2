import React, { useEffect, useRef } from "react";

const LiveSupportPopup = ({
  showAgentPopup,
  setShowAgentPopup,
  chatMessages,
  chatInput,
  setChatInput,
  sendChat,
  handleImageUpload,
  imageUrl,
  setImageUrl,
  ticketStatus,
}) => {
  const bottomRef = useRef(null);

  console.log("ticketStatus", ticketStatus);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const getTime = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (!showAgentPopup) return null;

  return (
    <div className="fixed inset-0 bg-black/90 sm:bg-black/60 flex items-end sm:items-center justify-center z-[9999] sm:p-4">
      {/* Main Container: 
          - Mobile: Full width/height (100dvh handles mobile browser toolbars)
          - Desktop: Max width 420px, 85vh height, rounded corners
      */}
      <div className="bg-[#0b141a] w-full sm:max-w-[420px] h-[100dvh] sm:h-[85vh] flex flex-col sm:rounded-2xl border border-white/5 shadow-2xl overflow-hidden">
        {/* HEADER */}
        <div className="bg-[#111b21] p-3 sm:p-4 flex items-center justify-between border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAgentPopup(false)}
              className="p-1 -ml-1 text-gray-300 hover:text-white transition-colors"
              aria-label="Close Chat"
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
              >
                <path d="M19 12H5m7-7l-7 7 7 7" />
              </svg>
            </button>

            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#3b4a54] flex items-center justify-center text-xl">
                👤
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#00a884] border-2 border-[#111b21] rounded-full"></div>
            </div>

            <div className="flex flex-col">
              <span className="text-[15px] font-medium text-[#e9edef] leading-tight">
                Live Support
              </span>
              <span className="text-[12px] text-[#00a884] font-medium">
                online
              </span>
            </div>
          </div>

          <div className="text-gray-400 p-2 hover:bg-white/5 rounded-full cursor-pointer transition-colors">
            {/* <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg> */}
          </div>
        </div>

        {/* CHAT AREA */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar"
          style={{
            backgroundImage: `url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')`,
            backgroundBlendMode: "multiply",
            backgroundColor: "#0b141a",
            backgroundSize: "400px",
          }}
        >
          {chatMessages.map((msg, i) => {
            const isUser = msg.type === "User";
            return (
              <div
                key={i}
                className={`flex ${isUser ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`relative max-w-[85%] px-3 py-2 shadow-md text-[14.5px] break-words
                    ${
                      isUser
                        ? "bg-[#005c4b] text-[#e9edef] rounded-l-xl rounded-br-xl"
                        : "bg-[#202c33] text-[#e9edef] rounded-r-xl rounded-bl-xl"
                    }`}
                >
                  {msg.attachments?.map((att, index) => (
                    <img
                      key={index}
                      src={att.url}
                      alt="attachment"
                      className="rounded-lg mb-2 max-w-full border border-black/20"
                    />
                  ))}

                  <div className="leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-1 opacity-70">
                    <span className="text-[10px] uppercase">{getTime()}</span>
                    {isUser && (
                      <span className="text-[#53bdeb]">
                        <svg
                          viewBox="0 0 16 15"
                          width="14"
                          height="14"
                          fill="currentColor"
                        >
                          <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879 5.817 7.7a.374.374 0 0 0-.531.055l-.464.581a.396.396 0 0 0 .054.545l3.388 2.59a.365.365 0 0 0 .51-.063l5.29-6.548a.396.396 0 0 0-.054-.545zm-4.418 0l-.478-.372a.365.365 0 0 0-.51.063L4.248 9.879 1.4 7.7a.374.374 0 0 0-.531.055l-.464.581a.396.396 0 0 0 .054.545l3.388 2.59a.365.365 0 0 0 .51-.063l5.29-6.548a.396.396 0 0 0-.054-.545z" />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* INPUT SECTION */}
        <div className="bg-[#111b21] p-2 sm:p-3 border-t border-white/5 shrink-0">
          {/* Image Preview Overlay - Positioned above input */}
          {imageUrl && (
            <div className="mb-2 px-2 animate-in slide-in-from-bottom-4">
              <div className="relative inline-block">
                <img
                  src={imageUrl}
                  alt="preview"
                  className="max-w-[120px] max-h-[120px] rounded-lg border-2 border-[#00a884] object-cover"
                />
                <button
                  onClick={() => setImageUrl("")}
                  className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {ticketStatus.status === "resolved" ||
          ticketStatus.status === "closed" ? (
            <div
              className={`p-4 rounded-xl mb-4 flex flex-col gap-1 border-l-4 shadow-sm ${
                ticketStatus.status === "resolved"
                  ? "bg-green-900/20 border-green-500 text-green-100"
                  : "bg-red-900/20 border-red-500 text-red-100"
              }`}
            >
              <div className="flex items-center gap-2 font-bold uppercase text-xs tracking-wider">
                <span
                  className={`w-2 h-2 rounded-full ${ticketStatus.status === "resolve" ? "bg-green-500" : "bg-red-500"}`}
                ></span>
                Ticket{" "}
                {ticketStatus.status === "resolved" ? "Resolved" : "Closed"}
              </div>
              <p className="text-sm opacity-90 italic">
                "{" "}
                {ticketStatus.status === "resolved"
                  ? ticketStatus.resolutionReason
                  : ticketStatus.closeReason}{" "}
                "
              </p>
            </div>
          ) : (
            <div className="flex items-end gap-2">
              <div className="flex-1 flex items-center bg-[#2a3942] rounded-2xl px-3 transition-all focus-within:bg-[#32434d]">
                <label className="group cursor-pointer p-2.5 hover:bg-white/20 rounded-full transition-all duration-150 shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5" // Thoda mota stroke line, clearly dikhne ke liye
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-gray-200 group-hover:text-white" // Default color thoda aur white kar diya
                  >
                    {/* Standard Paperclip Icon Path */}
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>

                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e.target.files[0])}
                  />
                </label>

                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendChat();
                    }
                  }}
                  placeholder="Type a message"
                  className="flex-1 bg-transparent border-none outline-none text-[#e9edef] text-[15px] py-3 px-1 placeholder-gray-500 min-w-0"
                />
              </div>

              <button
                onClick={sendChat}
                disabled={!chatInput.trim() && !imageUrl}
                className="w-12 h-12 flex items-center justify-center bg-[#00a884] hover:bg-[#008f72] rounded-full text-white shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:grayscale shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="currentColor"
                  className={!chatInput.trim() && !imageUrl ? "" : "ml-1"}
                >
                  <path d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z"></path>
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveSupportPopup;
