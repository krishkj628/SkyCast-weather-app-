import { AlertTriangle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="max-w-md mx-auto mt-8 bg-flare/5 border border-flare/30 rounded-2xl p-6 text-center">
      <AlertTriangle className="w-10 h-10 text-flare mx-auto mb-3" />
      <p className="text-ink font-medium">{message}</p>
    </div>
  );
};

export default ErrorMessage;
