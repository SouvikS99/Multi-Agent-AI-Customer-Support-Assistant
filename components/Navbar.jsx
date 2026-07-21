import useAuth from "../hooks/useAuth";
import useConversation from "../hooks/useConversation";

function Navbar() {

    const { logoutUser } = useAuth();

    const {
        clearChat,
        setConversationId
    } = useConversation();

    function handleLogout() {

        clearChat();

        setConversationId(null);

        logoutUser();

    }

    return (

        <div className="bg-blue-600 text-white flex justify-between items-center p-4">

            <h1 className="text-xl font-bold">
                AI Customer Support
            </h1>

            <button

                onClick={handleLogout}

                className="bg-red-500 px-4 py-2 rounded"

            >

                Logout

            </button>

        </div>

    );

}

export default Navbar;