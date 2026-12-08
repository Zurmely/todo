import * as React from "react";

export function OfflineBanner({ message }: { message: string }) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener("sw-ready", show);
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg) setVisible(true);
      });
    }
    return () => window.removeEventListener("sw-ready", show);
  }, []);

  if (!visible) return null;

  return (
    <p className="bg-muted text-muted-foreground px-4 py-1.5 text-center text-xs">
      {message}
    </p>
  );
}
