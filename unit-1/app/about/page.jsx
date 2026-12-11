// Create a new Next.js application using the App Router. 
// Build a Home page (app/page.js) and an About page (app/about/page.js). 
// Create a shared Navbar component with links to both pages using the Link component, 
// and display it through the root layout.js. Show the project name and today's date on the Home page.

export default function About() {
  return (
    <div className="text-center mt-16 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        About Us
      </h1>

      <p className="text-lg">
        This is the About page of my Next.js application.
      </p>
    </div>
  );
}