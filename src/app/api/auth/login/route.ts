import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Mock authentication logic
        // In a real app, you would check against a database
        if (email === 'demo@roya.ai' && password === 'demo123') {
            return NextResponse.json({
                success: true,
                user: {
                    name: 'Demo User',
                    email: 'demo@roya.ai',
                    role: 'admin'
                }
            });
        } else {
            return NextResponse.json(
                { success: false, message: 'Invalid email or password' },
                { status: 401 }
            );
        }
    } catch (error) {
        return NextResponse.json(
            { success: false, message: 'Something went wrong' },
            { status: 500 }
        );
    }
}
