import type { ReactNode } from "react";
export default function DashboardShell({navigation,header,children}:{navigation:ReactNode;header:ReactNode;children:ReactNode}){return <div className="flex min-h-dvh">{navigation}<div className="min-w-0 flex-1 bg-secondary">{header}<main>{children}</main></div></div>;}
