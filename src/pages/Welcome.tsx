import React from 'react'
import { useNavigate } from 'react-router-dom'
import MobileFrame from '../components/MobileFrame'

export default function Welcome() {
    const navigate = useNavigate()

    return (
        <MobileFrame>
            <div className="mt-auto">
                <h1 className="text-2xl font-semibold text-gray-900">Welcome to PopX</h1>
                <p className="mt-2 text-sm font-medium text-gray-400 leading-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    sed do eiusmod tempor.
                </p>

                <div className="mt-6 space-y-3">
                    <button
                        onClick={() => navigate('/create-account')}
                        className="w-full rounded-md bg-violet-600 px-4 py-3 text-white font-medium hover:bg-violet-700 active:bg-violet-800 transition-colors"
                        type="button"
                    >
                        Create Account
                    </button>
                    <button
                        onClick={() => navigate('/signin')}
                        className="w-full rounded-md bg-violet-300 px-4 py-3 font-medium hover:bg-violet-400 active:bg-violet-400 transition-colors"
                        type="button"
                    >
                        Already Registered? Login
                    </button>
                </div>
            </div>
        </MobileFrame>
    )
}
