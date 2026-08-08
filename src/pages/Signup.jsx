import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, User, ArrowRight } from 'lucide-react'

const Signup = () => {
  return (
    <div className='min-h-[80vh] flex items-center justify-center px-6 py-20 bg-zinc-50'>
      <div className='w-full max-w-md'>
        <div className='bg-white p-8 md:p-12 rounded-3xl premium-shadow border border-zinc-100'>
          <div className='text-center mb-10'>
            <h1 className='text-3xl font-bold text-zinc-900 mb-2'>Create Account</h1>
            <p className='text-zinc-500'>Join us and start your premium shopping journey</p>
          </div>

          <form className='flex flex-col gap-5'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-zinc-700 ml-1'>Full Name</label>
              <div className='relative'>
                <User className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400' size={18} />
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className='w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all'
                />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-zinc-700 ml-1'>Email Address</label>
              <div className='relative'>
                <Mail className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400' size={18} />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className='w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all'
                />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-zinc-700 ml-1'>Password</label>
              <div className='relative'>
                <Lock className='absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400' size={18} />
                <input
                  type="password"
                  placeholder="Enter New Password"
                  className='w-full bg-zinc-50 border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all'
                />
              </div>
            </div>

            <button className='w-full bg-zinc-900 text-white font-bold py-4 rounded-2xl mt-4 flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors cursor-pointer'>
              Create Account
              <ArrowRight size={20} />
            </button>
          </form>

          <div className='mt-10 text-center'>
            <p className='text-zinc-500 text-sm'>
              Already have an account? <Link to="/login" className='text-primary font-bold hover:underline cursor-pointer'>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup;