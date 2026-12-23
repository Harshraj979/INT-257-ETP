export default async function PhotoPage({ params }) {
    const { id } = await params;

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold">
                Photo {id}
            </h1>

            <div className="mt-4 p-20 bg-gray-200 rounded-lg">
                Full Page Photo {id}
            </div>
        </div>
    );
}