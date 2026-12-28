import Image from "next/image";
//import photo3 from "@/public/next.svg";

export default function Gallery() {
    return (
        <div className="p-8">

            <h1 className="text-2xl font-bold mb-6">
                My Photo Gallery
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                {/* Image 1: Width, Height and Priority */}
                <Image
                    src="/file.svg"
                    alt="Photo 1"
                    width={400}
                    height={300}
                    priority
                    className="rounded-lg"
                />

                {/* Image 2: Fill and Sizes */}
                <div className="relative h-64 w-full">
                    <Image
                        src="/globe.svg"
                        alt="Photo 2"
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover rounded-lg"
                    />
                </div>

                {/* Image 3: Blur Placeholder */}
                {/* <Image
                    src={photo3}
                    alt="Photo 3"
                    placeholder="blur"
                    className="rounded-lg"
                /> */}

                {/* Image 4: Normal Image */}
                <Image
                    src="/window.svg"
                    alt="Photo 4"
                    width={400}
                    height={300}
                    className="rounded-lg"
                />

                {/* Image 5: Remote Image */}
                <Image
                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                    alt="Landscape"
                    width={400}
                    height={300}
                    className="rounded-lg"
                />

            </div>
        </div>
    );
}