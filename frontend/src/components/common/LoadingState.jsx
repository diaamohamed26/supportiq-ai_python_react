import Spinner from "./Spinner";

export default function LoadingState({ message = "Loading..." }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-sm text-slate-500">
      <Spinner size={30} />
      {message}
    </div>
  );
}
