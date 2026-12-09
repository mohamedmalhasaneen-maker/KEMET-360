import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090B0F] text-[#F5EFE2] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#D4AF37]/30 bg-[#121620] rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#E5C158]">
              حدث خطأ غير متوقع · Unexpected Error
            </h2>
            <p className="text-sm text-[#BCAE93] leading-relaxed">
              تم رصد خطأ أثناء عرض الواجهة. يمكنك إعادة تحميل الصفحة للاستمرار بأمان.
            </p>
            <pre className="text-xs bg-black/40 p-3 rounded border border-white/10 overflow-auto max-h-36 text-amber-200">
              {this.state.message}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-[#D4AF37] text-[#090B0F] font-semibold text-sm hover:bg-[#E5C158] transition-colors"
            >
              إعادة التحميل · Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
