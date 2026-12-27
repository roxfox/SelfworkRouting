import useFetch from "../hooks/useFetch";

function Posts() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (loading) return <p>Caricamento...</p>;

  if (error) return <p>Errore: {error}</p>;

  return (
    <div>
      <h1>Lista Posts</h1>

      {data.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;