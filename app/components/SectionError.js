export default function SectionError({ message }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 space-y-1"
    >
      <h2 className="text-lg font-semibold text-red-900">
        Something went wrong
      </h2>
      <p>{message}</p>
    </div>
  );
}
