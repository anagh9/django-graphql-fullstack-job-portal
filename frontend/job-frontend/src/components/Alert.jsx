export default function Alert({ message, type, onClose }) {
    if (!message) return null;

    const bg =
        type === "error"
            ? "bg-red-500"
            : type === "success"
                ? "bg-green-500"
                : "bg-blue-500";

    return (
        <div className={`fixed top-5 right-5 ${bg} text-white px-4 py-3 rounded shadow`}>
            <div className="flex justify-between items-center space-x-4">
                <span>{message}</span>
                <button onClick={onClose}>✖</button>
            </div>
        </div>
    );
}