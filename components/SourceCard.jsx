function SourceCard({ source }) {

    return (

        <div className="bg-gray-100 border rounded-lg p-3 mt-2">

            <div className="font-semibold">

                {source.source}

            </div>

            <div className="text-sm text-gray-600">

                Page {source.page}

            </div>

            <div className="text-xs mt-2 text-gray-700">

                {source.text.slice(0, 180)}...

            </div>

        </div>

    );

}

export default SourceCard;