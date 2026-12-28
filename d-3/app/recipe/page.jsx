import RecipeList from "@/components/RecipeList";

export default function Home() {
    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold">Cooking Club</h1>
            <RecipeList />
        </div>
    );
}