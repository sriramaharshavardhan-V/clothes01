import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { dbClient } from '@/lib/db';
import { signToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { loginType, email, password, phone, name } = body;

    if (loginType === 'salesperson') {
      if (!email || !password) {
        return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
      }

      const user = await dbClient.users.findOne({ email });
      if (!user || user.role !== 'salesperson') {
        return NextResponse.json({ error: 'Invalid credentials or access denied' }, { status: 401 });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }

      const token = signToken({
        userId: user._id,
        email: user.email,
        name: user.name,
        role: 'salesperson'
      });

      const response = NextResponse.json({
        success: true,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: 'salesperson'
        }
      });

      response.headers.set(
        'Set-Cookie',
        `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
      );

      return response;
    } else {
      // Customer Login (Phone or Email)
      if (!phone && !email) {
        return NextResponse.json({ error: 'Phone number or Email is required' }, { status: 400 });
      }

      const identifier = phone || email;
      const customerName = name || `Guest (${identifier.slice(-4)})`;
      const customerNum = `CUST-${Math.floor(1000 + Math.random() * 9000)}`;

      // Generate a customer token
      const token = signToken({
        userId: `cust-${Date.now()}`,
        name: customerName,
        role: 'customer',
        customerNumber: customerNum
      });

      const response = NextResponse.json({
        success: true,
        user: {
          id: `cust-${Date.now()}`,
          name: customerName,
          role: 'customer',
          customerNumber: customerNum
        }
      });

      response.headers.set(
        'Set-Cookie',
        `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
      );

      return response;
    }
  } catch (err: any) {
    console.error("Login API Error:", err);
    return NextResponse.json({ error: 'Server error during authentication' }, { status: 500 });
  }
}
