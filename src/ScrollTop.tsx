import { useEffect, useState } from "react";

type Props = {
  label: string;
  onVisibleChange?: (visible: boolean) => void;
};

export default function ScrollTop({ label, onVisibleChange }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 420;
      setVisible(next);
      onVisibleChange?.(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onVisibleChange]);

  if (!visible) return null;

  return (
    <button
      className="scroll-top"
      type="button"
      aria-label={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}
