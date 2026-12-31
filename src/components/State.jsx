export default function State({ error, empty, retry }) {
  if (!error && !empty) return <div className="state"><span className="loading loading-spinner loading-lg" /></div>;
  return (<div className="state" role="status"><span className="group">{error ? "!" : "0"}</span>
    <h3>{error ? "Something went wrong" : "Nothing here yet"}</h3><p>{error === "Failed to fetch" ? "Cannot reach the server. Check that it is running, then try again." : error || empty}</p>
    {retry && <button className="btn btn-red" onClick={retry}>Try again</button>}</div>);
}
