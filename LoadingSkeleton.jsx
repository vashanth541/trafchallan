export default function LoadingSkeleton({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {/* Animated dots */}
      <div className="flex gap-2 mb-6">
        <div className="w-3 h-3 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-3 h-3 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-3 h-3 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>

      {/* Loading message */}
      <p className="text-base font-medium text-slate-600 text-center">{message}</p>

      {/* Skeleton lines */}
      <div className="w-full max-w-sm mt-8 space-y-3">
        <div className="h-4 bg-slate-200 rounded-full animate-pulse w-full" />
        <div className="h-4 bg-slate-200 rounded-full animate-pulse w-4/5" />
        <div className="h-4 bg-slate-200 rounded-full animate-pulse w-3/5" />
        <div className="h-12 bg-slate-100 rounded-xl animate-pulse w-full mt-4" />
        <div className="h-12 bg-slate-100 rounded-xl animate-pulse w-full" />
      </div>
    </div>
  );
}
