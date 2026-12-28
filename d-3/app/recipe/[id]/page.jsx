import { recipes } from "@/lib/recipe";
import { notFound } from "next/navigation";

export const revalidate = 60;

export function generateStaticParams() {
    return recipes.map((r) => ({
        id: r.id
    }));
}

export default async function Recipe({ params }) {
    const { id } = await params;
    const recipe = recipes.find((r) => r.id === id);

    if (!recipe) {
        notFound();
    }

    return (
        <div className="p-5">
            <h1 className="text-2xl">{recipe.name}</h1>
            <h2>Ingredients</h2>
            {recipe.ingredients.map((i) => (
                <p key={i}>{i}</p>
            ))}
            <h2>Instructions</h2>
            <p>{recipe.instructions}</p>
        </div>
    );
}