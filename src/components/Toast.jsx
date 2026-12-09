import { useToast } from "../lib/toast.js";

export default function Toast() {
  const msg = useToast();
  if (!msg) return null;
  return <div className="toast">{msg}</div>;
}
