import { useState } from "react";
import { sendQuestion } from "../services/api";
import Message from "./Message";
import ApprovalModal from "./ApprovalModal";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const [showApproval, setShowApproval] = useState(false);
  const [approvalState, setApprovalState] = useState(null);

  const handleSend = async () => {
    if (!question.trim()) return;

    // Add user message
    const userMessage = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await sendQuestion(question);

      console.log(response);

      // Approval Required
      if (response.approval) {
        setApprovalState(response.state);
        setShowApproval(true);
      } else {
        const aiMessage = {
          role: "assistant",
          content: response.answer,
        };

        setMessages((prev) => [...prev, aiMessage]);
      }
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Server Error",
        },
      ]);
    }

    setQuestion("");
  };

  return (
    <div
      style={{
        width: "900px",
        margin: "30px auto",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Enterprise Agentic AI</h2>

      <div
        style={{
          height: "500px",
          overflowY: "auto",
          border: "1px solid #ddd",
          padding: "15px",
          marginBottom: "20px",
        }}
      >
        {messages.map((msg, index) => (
          <Message key={index} message={msg} />
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          style={{
            flex: 1,
            padding: "12px",
          }}
          placeholder="Ask anything..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={handleSend}
          style={{
            padding: "12px 25px",
          }}
        >
          Send
        </button>
      </div>

      <ApprovalModal
        open={showApproval}
        state={approvalState}
        closeModal={() => setShowApproval(false)}
        addMessage={setMessages}
      />
    </div>
  );
}

export default Chat;