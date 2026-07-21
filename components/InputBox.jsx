import { useState } from "react";

function InputBox({ onSend, disabled }) {

    const [message, setMessage] = useState("");

    const handleSend = () => {

        if (!message.trim()) return;

        onSend(message);

        setMessage("");
    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter" && !e.shiftKey) {

            e.preventDefault();

            handleSend();

        }

    };

    return (

        <div className="flex gap-2 mt-4">

            <textarea

                rows={2}

                value={message}

                disabled={disabled}

                onChange={(e) => setMessage(e.target.value)}

                onKeyDown={handleKeyDown}

                placeholder="Ask anything..."

                className="flex-1 border rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"

            />

            <button

                disabled={disabled}

                onClick={handleSend}

                className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"

            >

                Send

            </button>

        </div>

    );

}

export default InputBox;