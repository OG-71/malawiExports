
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const router = useRouter();
  const [userType, setUserType] = useState('buyer');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (authData.user) {
        const { error: profileError } = await supabase
          .from('users')
          .insert([
            {
              id: authData.user.id,
              email: formData.email,
              first_name: formData.firstName,
              last_name: formData.lastName,
              phone: formData.phone,
              company: formData.company,
              country: formData.country,
              user_type: userType
            }
          ]);

        if (profileError) {
          setError('Failed to create user profile');
        } else {
          router.push('/');
          router.refresh();
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link href="/" className="text-3xl font-[\'Pacifico\'] text-green-600 mb-4 block">
            MalawiExport
          </Link>
          <h2 className="text-2xl font-bold text-gray-900">Create Your Account</h2>
          <p className="mt-2 text-gray-600">Join our agricultural marketplace</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
           {/* User Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">I want to:</label>
            <div className="flex gap-4">
            <Link href='/register/RegBuyer'> 
            <button
                type="button"
                onClick={() => setUserType('buyer')}
                className={`flex-1 p-4 rounded-lg border-2 cursor-pointer ${
                  userType === 'buyer'
                    ? 'border-green-600 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-8 h-8 flex items-center justify-center mx-auto mb-2">
                  <i className="ri-shopping-cart-line text-2xl"></i>
                </div>
                <div className="text-sm font-medium">Buy Products</div>
                <div className="text-xs text-gray-500">Import from Malawi</div>
              </button>
              </Link> 
              </div>
              <nav>
                <Link href='/register/RegSeller' className="font-medium text-green-600 hover:text-green-500">
                  <button
                    type="button"

                    onClick={() => setUserType('seller')}
                    className={`flex-1 p-4 rounded-lg border-2 cursor-pointer ${
                      userType === 'seller'
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      
                    <div className="w-8 h-8 flex items-center justify-center mx-auto mb-2">
                      <i className="ri-store-line text-2xl"></i>
                    </div>
                    <div className="text-sm font-medium">
                      Sell Products
                    </div>
                    <div className="text-xs text-gray-500">
                      Export from Malawi
                    </div>
                  </button>
                  </Link>
                
                </nav>
              
              </div>
              </form>
            </div>
          </div>
        
  )
}