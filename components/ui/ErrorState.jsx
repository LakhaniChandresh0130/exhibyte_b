import React from 'react';
import { AlertCircle, ShieldAlert, Lock, RotateCcw } from 'lucide-react';
import { Button } from './Button';

export function ErrorState({
  title = 'Something went wrong',
  message = 'An unexpected error occurred while loading this data.',
  onRetry,
  error,
  className = '',
}) {
  const isForbidden = error?.status === 403 || error?.isForbidden || message?.toLowerCase().includes('permission');
  const isUnauthorized = error?.status === 401 || error?.isUnauthorized;

  const displayTitle = isForbidden
    ? 'Access Restricted'
    : isUnauthorized
    ? 'Authentication Required'
    : title;

  const displayMessage = error?.message || message;

  return (
    <div
      className={`rounded-2xl border p-6 text-center flex flex-col items-center justify-center bg-white ${
        isForbidden
          ? 'border-amber-200/80 bg-amber-50/20'
          : isUnauthorized
          ? 'border-blue-200/80 bg-blue-50/20'
          : 'border-rose-200/80 bg-rose-50/20'
      } ${className}`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
          isForbidden
            ? 'bg-amber-100 text-amber-600'
            : isUnauthorized
            ? 'bg-blue-100 text-blue-600'
            : 'bg-rose-100 text-rose-600'
        }`}
      >
        {isForbidden ? (
          <ShieldAlert className="w-6 h-6" />
        ) : isUnauthorized ? (
          <Lock className="w-6 h-6" />
        ) : (
          <AlertCircle className="w-6 h-6" />
        )}
      </div>

      <h4 className="text-base font-semibold text-slate-900 mb-1">{displayTitle}</h4>
      <p className="text-sm text-slate-600 max-w-sm mb-4 leading-relaxed">{displayMessage}</p>

      {onRetry && !isForbidden && !isUnauthorized && (
        <Button variant="outline" size="sm" onClick={onRetry} icon={RotateCcw}>
          Try Again
        </Button>
      )}

      {isUnauthorized && (
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            if (typeof window !== 'undefined') window.location.href = '/login';
          }}
        >
          Sign In
        </Button>
      )}
    </div>
  );
}
