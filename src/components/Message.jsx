function Message({ message }) {
  return (
    <div
      style={{
        marginBottom: "15px",
        textAlign: message.role === "user" ? "right" : "left",
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "12px",
          borderRadius: "8px",
          background:
            message.role === "user" ? "#DCF8C6" : "#F1F1F1",
          maxWidth: "80%",
        }}
      >
        <strong>
          {message.role === "user" ? "You" : "AI"}
        </strong>

        <br />

        {message.content}
      </div>
    </div>
  );
}

export default Message;