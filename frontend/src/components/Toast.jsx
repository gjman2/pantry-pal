const toastStyles = {
  success: "border-green-200 bg-green-50 text-green-800",
  error: "border-red-200 bg-red-50 text-red-800",
};

export default function Toast({ message, type = "success", onClose }) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`fixed right-5 top-5 z-100 flex w-full max-w-sm items-start gap-3 rounded-lg border p-4 shadow-lg ${toastStyles[type] || toastStyles.success}`}
    >
      <p className="flex-1 text-sm font-medium">{message}</p>

      <button
        type="button"
        onClick={onClose}
        className="text-lg opacity-60 hover:opacity-100"
        aria-label="Close notification"
      >
        &times;
      </button>
    </div>
  );
}
