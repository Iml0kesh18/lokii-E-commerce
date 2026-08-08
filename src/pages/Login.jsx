import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, ArrowRight } from 'lucide-react'

const Login = () => {
  return (
    <div className='min-h-[80vh] flex items-center justify-center px-6 py-20 bg-zinc-50'>
      <div className='w-full max-w-md'>
        <div className='bg-white p-8 md:p-12 rounded-3xl premium-shadow border border-zinc-100'>
          <div className='text-center mb-10'>
            <h1 className='text-3xl font-bold text-zinc-900 mb-2'>Welcome Back </h1>
            <p className='text-zinc-500'>Enter your details to access your account</p>
          </div>

          <form className='flex flex-col gap-5'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-zinc-700 ml-1'>Email Address</label>
              <div className='relative'>
                <Mail className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400' size={18} />
                <input
                  type="email"
                  placeholder="name@example.com"
                  className='w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all'
                />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <div className='flex justify-between items-center ml-1'>
                <label className='text-sm font-semibold text-zinc-700'>Password</label>
                <Link to="/forgot-password" size="sm" className='text-xs font-bold text-primary hover:underline cursor-pointer'>Forgot password?</Link>
              </div>
              <div className='relative'>
                <Lock className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400' size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className='w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all'
                />
              </div>
            </div>

            <button className='w-full bg-zinc-900 text-white font-bold py-4 rounded-2xl mt-4 flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors cursor-pointer'>
              Sign In
              <ArrowRight size={20} />
            </button>
          </form>

          <div className='mt-10 text-center'>
            <p className='text-zinc-500 text-sm'>
              Don't have an account? <Link to="/signup" className='text-primary font-bold hover:underline cursor-pointer'>Create account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;