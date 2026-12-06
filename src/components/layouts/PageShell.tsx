import type { ReactNode } from "react";
export default function PageShell({header,children,footer}:{header:ReactNode;children:ReactNode;footer?:ReactNode}){return <>{header}<main>{children}</main>{footer}</>;}
