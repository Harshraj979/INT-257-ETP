export default function HeavyComponent() {
    return (
        <div className="border p-4 mt-5">
            <h2>Heavy Component</h2>
            <p>This component is lazy loaded using next/dynamic.</p>
        </div>
    );
}