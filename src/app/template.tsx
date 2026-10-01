"use client";

import styles from "./template.module.css";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={styles.pageTransition} style={{ opacity: 0 }} />;
  }

  return (
    <div key={`content-${pathname}`} className={styles.pageTransition}>
      {children}
    </div>
  );
}

