
import useFetch from "../hooks/useFetch";

function Posts() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-base-200">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="ml-3">Caricamento...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
        <div className="alert alert-error max-w-md">
          <span>Errore: {error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-3">
          Lista Posts
        </h1>

        <p className="text-center text-base-content/60 mb-8">
          Scopri tutti i post disponibili
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {data.map((post) => (
            <div
              key={post.id}
              className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
            >

              <div className="card-body">

                <div className="badge badge-primary mb-2">
                  Post #{post.id}
                </div>

                <h2 className="card-title capitalize">
                  {post.title}
                </h2>

                <p className="text-base-content/70">
                  {post.body}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Posts;
