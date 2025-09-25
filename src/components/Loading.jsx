export default function Loading() {
  return (
    <div className="flex justify-center items-center h-64">
      <img
        src="/images/pokeball.png"
        alt="Loading"
        className="w-16 h-16 animate-spin"
      />
    </div>
  );
}
