function TypingIndicator() {

    return (

        <div className="flex justify-start my-3">

            <div className="bg-gray-200 rounded-xl px-4 py-3">

                <div className="flex gap-2">

                    <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"></div>

                    <div
                        className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                    ></div>

                    <div
                        className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                    ></div>

                </div>

            </div>

        </div>

    );

}

export default TypingIndicator;