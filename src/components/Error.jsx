"use client";
import React from 'react'
import { useRouter } from 'next/navigation';

const Error = () => {
  const router = useRouter();
  const back = () => {
    router.replace('/');
  }
  return (
    <div>
      <h1 className='alert alert-danger'>Error</h1>
      <button className='btn btn-primary w-100' onClick={back}>Back to Home</button>
    </div>
  )
}

export default Error
