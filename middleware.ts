import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {readSession} from "@/lib/auth";
export function middleware(request:NextRequest){const path=request.nextUrl.pathname;if(!path.startsWith('/api/activity'))return NextResponse.next();const session=readSession(request.cookies.get('fleet_session')?.value);if(!session||session.role!=='ADMIN')return NextResponse.json({error:'Forbidden'},{status:403});return NextResponse.next()}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico).*)"]};
