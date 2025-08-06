import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  const formData = await req.formData();

  const user = {
    firstName: formData.get('firstName')?.toString() || '',
    lastName: formData.get('lastName')?.toString() || '',
    email: formData.get('email')?.toString() || '',
    phone: formData.get('phone')?.toString() || '',
    company: formData.get('company')?.toString() || '',
    country: formData.get('country')?.toString() || '',
    password: formData.get('password')?.toString() || '',
    role: formData.get('role')?.toString() || 'seller',
  };

  if (!user.email || !user.password || !user.firstName) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  if (user.password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
  }

  const { data: existingUser } = await supabase
    .from('users')
    .select('id')
    .eq('email', user.email)
    .single();

  if (existingUser) {
    return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(user.password, 10);

  // ✅ Insert user
  const { data: newUser, error: userInsertError } = await supabase.from('users').insert([
    {
      first_name: user.firstName,
      last_name: user.lastName,
      email: user.email,
      phone: user.phone,
      company: user.company,
      country: user.country,
      password: hashedPassword,
      role: user.role,
    },
  ]).select().single(); // return inserted user to get ID

  if (userInsertError || !newUser) {
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }

  // ✅ Insert profile
  const { error: profileError } = await supabase.from('profiles').insert([
    {
      user_id: newUser.id,
      avatar_url: '', // Optional, default empty
      bio: '',        // Optional, default empty
      website: '',    // Optional, default empty
    },
  ]);

  if (profileError) {
    return NextResponse.json({ error: 'User created, but failed to create profile' }, { status: 500 });
  }

  return NextResponse.json({ message: 'User and profile created successfully' }, { status: 201 });
}
