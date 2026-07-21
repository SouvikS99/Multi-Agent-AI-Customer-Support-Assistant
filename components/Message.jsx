import SourceCard from "./SourceCard";
import { CopyToClipboard } from "react-copy-to-clipboard";

import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

function Message({

    role,

    content,

    sources = [],

    timestamp

}) {

    const isUser = role === "user";

    return (

        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>

            <div
                className={`rounded-xl p-4 shadow max-w-3xl

                ${isUser ? "bg-blue-600 text-white" : "bg-white"}

                `}
            >

                <ReactMarkdown

                    remarkPlugins={[remarkGfm]}

                    components={{

                        code({

                            inline,

                            className,

                            children,

                            ...props

                        }) {

                            const match = /language-(\w+)/.exec(className || "");

                            return !inline && match ? (

                                <SyntaxHighlighter

                                    language={match[1]}

                                    PreTag="div"

                                >

                                    {String(children).replace(/\n$/, "")}

                                </SyntaxHighlighter>

                            ) : (

                                <code className={className} {...props}>

                                    {children}

                                </code>

                            );

                        }

                    }}

                >

                    {content}

                </ReactMarkdown>

                <div className="flex justify-between mt-3 text-xs text-gray-500">

                    <span>

                        {timestamp &&
                            new Date(timestamp).toLocaleTimeString()
                        }

                    </span>

                    {

                        !isUser &&

                        <CopyToClipboard text={content}>

                            <button>

                                Copy

                            </button>

                        </CopyToClipboard>

                    }

                </div>

                {

                    !isUser &&

                    sources.length > 0 &&

                    <div className="mt-4">

                        <h3 className="font-semibold mb-2">

                            Sources

                        </h3>

                        {

                            sources.map((source, index) => (

                                <SourceCard

                                    key={index}

                                    source={source}

                                />

                            ))

                        }

                    </div>

                }

            </div>

        </div>

    );

}

export default Message;