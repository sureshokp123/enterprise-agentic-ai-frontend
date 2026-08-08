import { approveRequest } from "../services/api";

function ApprovalModal({
  open,
  state,
  closeModal,
  addMessage,
}) {
  if (!open) return null;

  const handleApproval = async (approved) => {
    try {
      const response = await approveRequest(state, approved);

      addMessage((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.answer,
        },
      ]);
    } catch (err) {
      console.error(err);

      addMessage((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Approval API Error",
        },
      ]);
    }

    closeModal();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "420px",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 5px 20px rgba(0,0,0,.3)",
        }}
      >
        <h2>Approval Required</h2>

        <p>
          This operation will modify the employee database.
        </p>

        <p>
          Do you want to continue?
        </p>

        <div
          style={{
            marginTop: "25px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={() => handleApproval(false)}
            style={{
              padding: "10px 25px",
              background: "#ccc",
              border: "none",
              cursor: "pointer",
            }}
          >
            Reject
          </button>

          <button
            onClick={() => handleApproval(true)}
            style={{
              padding: "10px 25px",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}

export default ApprovalModal;