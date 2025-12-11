import toast from "react-hot-toast";

interface ToastOptions {
  duration?: number;
  icon?: string;
}

export function useToast() {
  const success = (message: string, options?: ToastOptions) => {
    toast.success(message, {
      duration: options?.duration ?? 4000,
      icon: options?.icon,
      style: {
        background: "#0a0a0a",
        color: "#f8fafc",
        border: "1px solid #262626",
      },
      iconTheme: {
        primary: "#10b981",
        secondary: "#f8fafc",
      },
    });
  };

  const error = (message: string, options?: ToastOptions) => {
    toast.error(message, {
      duration: options?.duration ?? 5000,
      icon: options?.icon,
      style: {
        background: "#0a0a0a",
        color: "#f8fafc",
        border: "1px solid #262626",
      },
      iconTheme: {
        primary: "#ef4444",
        secondary: "#f8fafc",
      },
    });
  };

  const info = (message: string, options?: ToastOptions) => {
    toast(message, {
      duration: options?.duration ?? 4000,
      icon: options?.icon ?? "ℹ️",
      style: {
        background: "#0a0a0a",
        color: "#f8fafc",
        border: "1px solid #262626",
      },
    });
  };

  const warning = (message: string, options?: ToastOptions) => {
    toast(message, {
      duration: options?.duration ?? 5000,
      icon: options?.icon ?? "⚠️",
      style: {
        background: "#0a0a0a",
        color: "#f8fafc",
        border: "1px solid #262626",
      },
    });
  };

  const loading = (message: string) => {
    return toast.loading(message, {
      style: {
        background: "#0a0a0a",
        color: "#f8fafc",
        border: "1px solid #262626",
      },
    });
  };

  const dismiss = (toastId?: string) => {
    if (toastId) {
      toast.dismiss(toastId);
    } else {
      toast.dismiss();
    }
  };

  const promise = <T>(
    promiseFn: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) => {
    return toast.promise(
      promiseFn,
      {
        loading: messages.loading,
        success: messages.success,
        error: messages.error,
      },
      {
        style: {
          background: "#0a0a0a",
          color: "#f8fafc",
          border: "1px solid #262626",
        },
        success: {
          iconTheme: {
            primary: "#10b981",
            secondary: "#f8fafc",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#f8fafc",
          },
        },
      }
    );
  };

  return {
    success,
    error,
    info,
    warning,
    loading,
    dismiss,
    promise,
  };
}
