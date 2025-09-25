import { nextAuthOptions } from '@/utils/next_auth_options';
import NextAuth from 'next-auth';

const handler = NextAuth(nextAuthOptions);
export { handler as GET, handler as POST };
